import "server-only";
import { site } from "@/content/site";

export const emailReady = () => Boolean(process.env.RESEND_API_KEY && process.env.EMAIL_FROM);
export const subscribeReady = () => Boolean(process.env.RESEND_API_KEY && process.env.RESEND_AUDIENCE_ID);

async function resend(path: string, body: object) {
  const res = await fetch(`https://api.resend.com${path}`, {
    method: "POST",
    headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(10_000),
  });
  if (!res.ok) throw new Error(`Email provider answered ${res.status}`);
}

export const sendEmail = (m: { to?: string; subject: string; text: string; replyTo?: string }) =>
  resend("/emails", {
    from: process.env.EMAIL_FROM,
    to: [m.to || process.env.CONTACT_EMAIL || site.email],
    subject: m.subject.replace(/[\r\n]+/g, " ").slice(0, 200),
    text: m.text,
    ...(m.replyTo ? { reply_to: m.replyTo } : {}),
  });

export const addSubscriber = (email: string) =>
  resend(`/audiences/${process.env.RESEND_AUDIENCE_ID}/contacts`, { email, unsubscribed: false });
