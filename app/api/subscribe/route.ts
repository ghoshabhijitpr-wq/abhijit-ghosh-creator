import { isEmail } from "@/lib/forms";
import { crossSite, fail, limited, readJson } from "@/lib/request";
import { addSubscriber, subscribeReady } from "@/lib/email";

export async function POST(req: Request) {
  if (crossSite(req)) return fail(403, "This form can only be sent from the website.");
  if (limited(req, "subscribe")) return fail(429, "Too many attempts. Try again in ten minutes.");
  const data = await readJson(req);
  if (data?.nickname) return Response.json({ ok: true });
  const email = typeof data?.email === "string" ? data.email.trim() : "";
  if (!isEmail(email)) return fail(422, "Enter a full email address, like name@example.com.");
  if (!subscribeReady()) return fail(503, "not-configured");
  try {
    await addSubscriber(email);
    return Response.json({ ok: true });
  } catch (e) {
    console.error("subscribe", e);
    return fail(502, "not-sent");
  }
}
