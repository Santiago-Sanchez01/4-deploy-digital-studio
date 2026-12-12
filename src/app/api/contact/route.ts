import { createContactHandler } from "@/lib/contact-server";

export const runtime = "nodejs";
const submit = createContactHandler({ endpoint: () => process.env.FORMSPREE_ENDPOINT });

export async function POST(request: Request): Promise<Response> {
  return submit(request);
}
