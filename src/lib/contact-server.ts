import { z } from "zod";
import { contactFields, contactSchema, type ContactErrors, type ContactResult } from "./contact-schema.ts";

const maxBytes = 16 * 1024;
const maxEntries = 1024;
const pendingMs = 30_000;
const acceptedMs = 10 * 60_000;
const uncertainMs = 60_000;
const requestSchema = contactSchema.extend({
  requestId: z.uuidv4(),
  _gotcha: z.string().max(500).optional(),
});

export function getFormspreeEndpoint(raw?: string): string | undefined {
  // Accept this collector only; no arbitrary request targets, credentials or query strings.
  const match = /^https:\/\/formspree\.io\/f\/[a-z0-9]{4,32}$/i.exec(raw?.trim() ?? "");
  return match?.[0];
}

function json(result: ContactResult, status: number): Response {
  return Response.json(result, { status, headers: { "Cache-Control": "no-store" } });
}

function sameOrigin(request: Request): boolean {
  const site = request.headers.get("sec-fetch-site");
  if (site && site !== "same-origin" && site !== "none") return false;
  const origin = request.headers.get("origin");
  if (!origin) return true; // JSON only; no CORS on this route. Some in-app browsers omit metadata.
  const url = new URL(request.url);
  if (origin === url.origin) return true;
  // Next may normalize the Request URL to localhost behind its HTTP server.
  // Compare the browser Origin against the request's public host and scheme.
  const headerValue = (name: string) => request.headers.get(name)?.split(",")[0].trim();
  const scheme = headerValue("x-forwarded-proto") ?? url.protocol.slice(0, -1);
  if (scheme !== "https" && scheme !== "http") return false;
  const hosts = [headerValue("host"), headerValue("x-forwarded-host")];
  return hosts.some(host => host && origin === `${scheme}://${host.toLowerCase()}`);
}

async function readJson(request: Request): Promise<unknown> {
  if ((request.headers.get("content-type") ?? "").split(";")[0].trim().toLowerCase() !== "application/json") {
    throw new TypeError("Expected JSON");
  }
  if (Number(request.headers.get("content-length") ?? 0) > maxBytes || !request.body) {
    throw new RangeError("Invalid body size");
  }
  const reader = request.body.getReader();
  const decoder = new TextDecoder("utf-8", { fatal: true });
  let total = 0;
  let text = "";
  try {
    for (;;) {
      const { value, done } = await reader.read();
      if (done) break;
      total += value.byteLength;
      if (total > maxBytes) throw new RangeError("Invalid body size");
      text += decoder.decode(value, { stream: true });
    }
    return JSON.parse(text + decoder.decode());
  } catch (error) {
    void reader.cancel().catch(() => {});
    throw error;
  } finally {
    reader.releaseLock();
  }
}

type Submission = { state: "sending" | "accepted"; expires: number };
type Dependencies = { endpoint: () => string | undefined; send?: typeof fetch; now?: () => number };

export function createContactHandler({ endpoint, send = fetch, now = Date.now }: Dependencies) {
  // Replay protection only for a warm instance. Never store form values, IPs, or email addresses.
  const submissions = new Map<string, Submission>();

  return async function submit(request: Request): Promise<Response> {
    if (!sameOrigin(request)) return json({ ok: false, code: "invalid" }, 403);

    let body: unknown;
    try {
      body = await readJson(request);
    } catch {
      return json({ ok: false, code: "invalid" }, 400);
    }
    const parsed = requestSchema.safeParse(body);
    if (!parsed.success) {
      const errors: ContactErrors = {};
      for (const field of contactFields) {
        const issue = parsed.error.issues.find(({ path }) => path[0] === field);
        if (issue) errors[field] = issue.message;
      }
      return json({ ok: false, code: "invalid", errors }, 422);
    }

    const { requestId, _gotcha, ...data } = parsed.data;
    if (_gotcha?.trim()) return json({ ok: false, code: "invalid" }, 422);
    const target = getFormspreeEndpoint(endpoint());
    if (!target) return json({ ok: false, code: "unavailable" }, 503);

    const nowMs = now();
    for (const [id, record] of submissions) if (record.expires <= nowMs) submissions.delete(id);
    const found = submissions.get(requestId);
    if (found) return found.state === "accepted" ? json({ ok: true }, 200) : json({ ok: false, code: "processing" }, 409);
    if (submissions.size >= maxEntries) return json({ ok: false, code: "unavailable" }, 503);

    submissions.set(requestId, { state: "sending", expires: nowMs + pendingMs });
    try {
      const reply = await send(target, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          name: data.name,
          email: data.email,
          ...(data.business ? { business: data.business } : {}),
          service: data.service,
          message: data.message,
          _gotcha: "",
        }),
        cache: "no-store",
        redirect: "error",
        signal: AbortSignal.timeout(8_000),
      });
      if (!reply.ok) {
        if (reply.status >= 500) submissions.set(requestId, { state: "sending", expires: now() + uncertainMs });
        else submissions.delete(requestId);
        return json({ ok: false, code: "provider" }, 502);
      }
      const acknowledgment: unknown = await reply.json();
      // @formspree/core uses a string "next" as the public collector's positive acknowledgment.
      // Do not trust or navigate to that redirect URL.
      const accepted =
        typeof acknowledgment === "object" && acknowledgment !== null &&
        !("error" in acknowledgment) && !("errors" in acknowledgment) &&
        (!("ok" in acknowledgment) || acknowledgment.ok === true) &&
        (("next" in acknowledgment && typeof acknowledgment.next === "string" && acknowledgment.next.length > 0) ||
          ("ok" in acknowledgment && acknowledgment.ok === true));
      if (!accepted) {
        submissions.set(requestId, { state: "sending", expires: now() + uncertainMs });
        return json({ ok: false, code: "provider" }, 502);
      }
      submissions.set(requestId, { state: "accepted", expires: now() + acceptedMs });
      return json({ ok: true }, 200);
    } catch {
      // A connection error may happen after the provider has consumed the request.
      submissions.set(requestId, { state: "sending", expires: now() + uncertainMs });
      return json({ ok: false, code: "provider" }, 502);
    }
  };
}
