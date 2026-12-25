import { getProduct } from "@/content/products";
import { emailReady, sendEmail } from "@/lib/email";
import { downloadToken, validWebhook } from "@/lib/payments";
import { siteUrl } from "@/lib/url";

/** Razorpay calls this for `order.paid`. It emails the download link even if the buyer closed the page. */
export async function POST(req: Request) {
  const raw = await req.text();
  if (!validWebhook(raw, req.headers.get("x-razorpay-signature") || "")) return new Response("Bad signature", { status: 400 });
  const event = JSON.parse(raw);
  if (event.event !== "order.paid") return new Response("Ignored");
  const product = getProduct(String(event.payload?.order?.entity?.notes?.slug));
  const to = event.payload?.payment?.entity?.email;
  if (!product?.delivery || !to) return new Response("Nothing to deliver");
  // A 5xx makes Razorpay retry, so a paid order isn't lost.
  if (!emailReady() || !process.env.DOWNLOAD_SECRET) return new Response("Email is not configured", { status: 503 });
  try {
    await sendEmail({
      to,
      subject: `Your copy of ${product.title}`,
      text: `Thank you for your purchase.\n\nOpen ${product.title} here (the link works for 7 days):\n${siteUrl()}/api/download?token=${downloadToken(product.slug)}\n\nIf anything is wrong, reply to this email.`,
    });
  } catch (e) {
    console.error("webhook", e);
    return new Response("Delivery failed", { status: 502 });
  }
  return new Response("Delivered");
}
