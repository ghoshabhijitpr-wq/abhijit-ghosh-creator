import { getProduct } from "@/content/products";
import { downloadToken, getOrder, validPayment } from "@/lib/payments";
import { crossSite, fail, readJson } from "@/lib/request";

export async function POST(req: Request) {
  if (crossSite(req)) return fail(403, "Checkout can only be completed from the website.");
  const d = await readJson(req);
  const [order, payment, signature] = [d?.razorpay_order_id, d?.razorpay_payment_id, d?.razorpay_signature].map(String);
  if (!validPayment(order, payment, signature)) return fail(400, "This payment couldn't be confirmed.");
  try {
    // The product is read from the paid order, so a cheap payment can't unlock another product.
    const product = getProduct(String((await getOrder(order)).notes?.slug));
    if (!product?.delivery) throw new Error(`No delivery set for order ${order}`);
    return Response.json({ ok: true, url: `/api/download?token=${downloadToken(product.slug)}` });
  } catch (e) {
    console.error("verify", e);
    return fail(502, "Payment received, but the download couldn't be prepared.");
  }
}
