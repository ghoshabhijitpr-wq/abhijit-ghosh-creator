import { forms, validate, type FormKind } from "@/lib/forms";
import { crossSite, fail, limited, readJson } from "@/lib/request";
import { emailReady, sendEmail } from "@/lib/email";

export async function POST(req: Request) {
  if (crossSite(req)) return fail(403, "This form can only be sent from the website.");
  if (limited(req, "enquiry")) return fail(429, "Too many messages in a short time. Try again in ten minutes.");
  const data = await readJson(req);
  if (!data || !Object.hasOwn(forms, String(data.kind))) return fail(400, "The form couldn't be read. Reload the page and try again.");
  if (data.nickname) return Response.json({ ok: true }); // hidden field: only bots fill it
  const form = forms[data.kind as FormKind];
  const { values, errors, ok } = validate(form.fields, data);
  if (!ok) return fail(422, "Check the highlighted fields.", { errors });
  if (!emailReady()) return fail(503, "not-configured");
  try {
    await sendEmail({
      subject: `${form.subject}: ${values.company || values.name}`,
      replyTo: values.email,
      text: form.fields.map((f) => `${f.label}\n${values[f.name] || "-"}`).join("\n\n"),
    });
    return Response.json({ ok: true });
  } catch (e) {
    console.error("enquiry", e);
    return fail(502, "not-sent");
  }
}
