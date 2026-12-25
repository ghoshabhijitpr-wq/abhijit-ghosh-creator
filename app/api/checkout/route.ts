import { getProduct } from "@/content/products";
import { canSell, createOrder } from "@/lib/payments";
import { crossSite, fail, limited, readJson } from "@/lib/request";

export async function POST(req: Request) {
  if (crossSite(req)) return fail(403, "Checkout can only be started from the website.");
  if (limited(req, "checkout", 20)) return fail(429, "Too many attempts. Try again in ten minutes.");
  const product = getProduct(String((await readJson(req))?.slug));
  if (!product) return fail(404, "That product isn't available.");
  if (!canSell(product)) return fail(409, "This product isn't on sale yet. You haven't been charged.");
  try {
    const order = await createOrder(product);
    return Response.json({ ok: true, orderId: order.id, amount: order.amount, key: process.env.RAZORPAY_KEY_ID });
  } catch (e) {
    console.error("checkout", e);
    return fail(502, "Checkout couldn't open. You haven't been charged. Try again in a minute.");
  }
}
