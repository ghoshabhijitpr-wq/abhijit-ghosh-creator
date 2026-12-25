import "server-only";
import { createHmac, timingSafeEqual } from "node:crypto";
import type { Product } from "@/content/products";

const env = (k: string) => process.env[k] || "";

export const paymentsReady = () => Boolean(env("RAZORPAY_KEY_ID") && env("RAZORPAY_KEY_SECRET") && env("DOWNLOAD_SECRET"));
export const canSell = (p: Product) => p.status === "live" && Boolean(p.delivery) && paymentsReady();

const hmac = (secret: string, data: string) => createHmac("sha256", secret).update(data).digest("hex");
function same(a: string, b: string) {
  const x = Buffer.from(a), y = Buffer.from(b);
  return x.length === y.length && timingSafeEqual(x, y);
}

async function razorpay(path: string, body?: object) {
  const res = await fetch(`https://api.razorpay.com/v1${path}`, {
    method: body ? "POST" : "GET",
    headers: {
      Authorization: "Basic " + Buffer.from(`${env("RAZORPAY_KEY_ID")}:${env("RAZORPAY_KEY_SECRET")}`).toString("base64"),
      "Content-Type": "application/json",
    },
    body: body ? JSON.stringify(body) : undefined,
    cache: "no-store",
    signal: AbortSignal.timeout(10_000),
  });
  if (!res.ok) throw new Error(`Payment provider answered ${res.status}`);
  return res.json();
}

/** The price always comes from the catalogue on the server, never from the browser. */
export const createOrder = (p: Product): Promise<{ id: string; amount: number }> =>
  razorpay("/orders", { amount: p.price * 100, currency: "INR", receipt: `${p.slug.slice(0, 20)}-${Date.now()}`, notes: { slug: p.slug } });

export const getOrder = (id: string): Promise<{ id: string; notes?: { slug?: string } }> =>
  razorpay(`/orders/${encodeURIComponent(id)}`);

export const validPayment = (orderId: string, paymentId: string, signature: string) =>
  Boolean(env("RAZORPAY_KEY_SECRET")) && same(hmac(env("RAZORPAY_KEY_SECRET"), `${orderId}|${paymentId}`), signature);

export const validWebhook = (raw: string, signature: string) =>
  Boolean(env("RAZORPAY_WEBHOOK_SECRET")) && same(hmac(env("RAZORPAY_WEBHOOK_SECRET"), raw), signature);

/** Download links carry their own expiry and signature, so no database is needed. */
export function downloadToken(slug: string, days = 7) {
  const body = Buffer.from(JSON.stringify({ slug, exp: Date.now() + days * 86_400_000 })).toString("base64url");
  return `${body}.${hmac(env("DOWNLOAD_SECRET"), body)}`;
}
export function readToken(token: string): string | null {
  const [body, sig] = token.split(".");
  if (!env("DOWNLOAD_SECRET") || !body || !sig || !same(hmac(env("DOWNLOAD_SECRET"), body), sig)) return null;
  const { slug, exp } = JSON.parse(Buffer.from(body, "base64url").toString());
  return exp > Date.now() ? slug : null;
}
