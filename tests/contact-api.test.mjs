import { randomUUID } from "node:crypto";
import { test } from "node:test";
import assert from "node:assert/strict";
import { adviceGoal, contactSchema, goalOptions } from "../src/lib/contact-schema.ts";
import { createContactHandler, getFormspreeEndpoint } from "../src/lib/contact-server.ts";

const endpoint = "https://formspree.io/f/demo1234";
const origin = "https://www.example.org";
const inbound = {
  name: "  Ana Pérez  ",
  email: "  hola@example.com  ",
  business: "",
  goal: goalOptions[0],
  message: "  Busco una web para mi negocio.  ",
  _gotcha: "",
};
const stub = () => Response.json({ next: "https://formspree.io/thanks" });
const post = (patch = {}, headers = {}) => new Request(origin + "/api/contact", {
  method: "POST",
  headers: { "Content-Type": "application/json", Origin: origin, ...headers },
  body: JSON.stringify({ ...inbound, requestId: randomUUID(), ...patch }),
});

test("schema trims input, permits omitted business, and whitelists the six business goals", () => {
  assert.equal(goalOptions.length, 6);
  assert.equal(contactSchema.parse({ ...inbound, business: undefined }).name, "Ana Pérez");
  for (const goal of goalOptions) assert.equal(contactSchema.parse({ ...inbound, goal }).goal, goal);
  assert.equal(contactSchema.safeParse({ ...inbound, goal: "Landing page" }).success, false);
  assert.equal(contactSchema.safeParse({ ...inbound, goal: "Aplicaciones personalizadas" }).success, false);
});

test("Formspree collector accepts only its HTTPS form path", () => {
  assert.equal(getFormspreeEndpoint(" " + endpoint + " "), endpoint);
  for (const invalid of ["", "http://formspree.io/f/abcd", "https://formspree.io.example.org/f/abcd", "https://formspree.io/f/abcd?foo=x"]) {
    assert.equal(getFormspreeEndpoint(invalid), undefined);
  }
});

test("validates the submission server-side before calling the provider", async () => {
  const handler = createContactHandler({ endpoint: () => endpoint, send: () => assert.fail("provider called") });
  const reply = await handler(post({ name: "", email: "mal", goal: "otro", message: "no" }));
  assert.equal(reply.status, 422);
  const body = await reply.json();
  assert.deepEqual(Object.keys(body.errors), ["name", "email", "goal", "message"]);
});

test("honeypot is rejected without forwarding or false success", async () => {
  const handler = createContactHandler({ endpoint: () => endpoint, send: () => assert.fail("provider called") });
  const reply = await handler(post({ _gotcha: "bot" }));
  assert.equal(reply.status, 422);
  assert.equal((await reply.json()).ok, false);
});

test("rejects cross-origin and non-JSON requests", async () => {
  const handler = createContactHandler({ endpoint: () => endpoint, send: () => assert.fail("provider called") });
  assert.equal((await handler(post({}, { Origin: "https://other.example.org" }))).status, 403);
  assert.equal((await handler(post({}, { "Sec-Fetch-Site": "cross-site" }))).status, 403);
  assert.equal((await handler(post({}, { "Content-Type": "text/plain" }))).status, 400);
});

test("caps oversized streaming bodies even without Content-Length", async () => {
  const handler = createContactHandler({ endpoint: () => endpoint, send: () => assert.fail("provider called") });
  assert.equal((await handler(post({ message: "📮".repeat(6000) }))).status, 400);
});

test("an unconfigured endpoint gives explicit unavailable, never success", async () => {
  const handler = createContactHandler({ endpoint: () => undefined, send: () => assert.fail("provider called") });
  const reply = await handler(post());
  assert.equal(reply.status, 503);
  assert.deepEqual(await reply.json(), { ok: false, code: "unavailable" });
});

test("confirmed provider acceptance includes email for Reply-To, sends no correlation ID, and cannot follow redirects", async () => {
  const handler = createContactHandler({ endpoint: () => endpoint, send: async (url, init) => {
    assert.equal(url, endpoint);
    assert.equal(init.method, "POST");
    assert.equal(init.redirect, "error");
    assert.deepEqual(JSON.parse(init.body), {
      name: "Ana Pérez", email: "hola@example.com", Objetivo: adviceGoal,
      message: "Busco una web para mi negocio.", _gotcha: "",
    });
    return stub();
  } });
  const reply = await handler(post({ goal: adviceGoal }));
  assert.equal(reply.headers.get("Cache-Control"), "no-store");
  assert.deepEqual(await reply.json(), { ok: true });
});

test("simultaneous duplicates are blocked; accepted submissions are replayed without sending a second email", async () => {
  let calls = 0;
  let notify;
  const started = new Promise((resolve) => { notify = resolve; });
  let release;
  const provider = new Promise((resolve) => { release = resolve; });
  const handler = createContactHandler({ endpoint: () => endpoint, send: async () => {
    calls++;
    notify();
    return provider;
  } });
  const requestId = randomUUID();
  const first = handler(post({ requestId }));
  await started;
  const second = await handler(post({ requestId }));
  assert.equal(second.status, 409);
  assert.deepEqual(await second.json(), { ok: false, code: "processing" });
  release(stub());
  assert.deepEqual(await (await first).json(), { ok: true });
  assert.deepEqual(await (await handler(post({ requestId }))).json(), { ok: true });
  assert.equal(calls, 1);
});

test("provider reject allows a same-ID retry; success is never shown for rejection", async () => {
  let calls = 0;
  const handler = createContactHandler({
    endpoint: () => endpoint,
    send: async () => ++calls === 1 ? Response.json({ errors: [{ message: "Details" }] }, { status: 429 }) : stub(),
  });
  const requestId = randomUUID();
  const failure = await handler(post({ requestId }));
  assert.deepEqual(await failure.json(), { ok: false, code: "provider" });
  assert.equal((await handler(post({ requestId }))).status, 200);
  assert.equal(calls, 2);
});

test("explicit provider errors override redirect or ok flags", async () => {
  const handler = createContactHandler({
    endpoint: () => endpoint,
    send: async () => Response.json({ next: "https://formspree.io/thanks", ok: true, error: "Blocked" }),
  });
  const reply = await handler(post());
  assert.equal(reply.status, 502);
  assert.deepEqual(await reply.json(), { ok: false, code: "provider" });
});

test("uncertain provider outcomes temporarily suppress retries; HTTP 200 alone never confirms receipt", async () => {
  let now = 0;
  let calls = 0;
  const handler = createContactHandler({
    now: () => now,
    endpoint: () => endpoint,
    send: async () => ++calls === 1 ? Response.json({ accepted: true }) : stub(),
  });
  const requestId = randomUUID();
  const failure = await handler(post({ requestId }));
  assert.equal(failure.status, 502);
  assert.equal((await handler(post({ requestId }))).status, 409);
  now = 60_001;
  assert.equal((await handler(post({ requestId }))).status, 200);
  assert.equal(calls, 2);
});

test("accepts browser Origin through Next when Request.url uses an internal host", async () => {
  const handler = createContactHandler({ endpoint: () => endpoint, send: stub });
  const request = new Request("http://localhost:3000/api/contact", {
    method: "POST",
    headers: {
      "Content-Type": "application/json", Origin: origin, "Sec-Fetch-Site": "same-origin",
      Host: "www.example.org", "X-Forwarded-Proto": "https",
    },
    body: JSON.stringify({ ...inbound, requestId: randomUUID() }),
  });
  assert.equal((await handler(request)).status, 200);
});
