import { createReadStream } from "node:fs";
import { stat } from "node:fs/promises";
import path from "node:path";
import { Readable } from "node:stream";
import { getProduct } from "@/content/products";
import { readToken } from "@/lib/payments";

export async function GET(req: Request) {
  const slug = readToken(new URL(req.url).searchParams.get("token") || "");
  if (!slug) return new Response("This download link has expired or is incomplete. Write to us with your payment ID for a new one.", { status: 403 });
  const delivery = getProduct(slug)?.delivery;
  if (!delivery) return new Response("This file isn't available.", { status: 404 });
  if ("url" in delivery) return new Response(null, { status: 302, headers: { Location: delivery.url } });
  const name = path.basename(delivery.file);
  const file = path.join(process.cwd(), "private", "downloads", name);
  try {
    const { size } = await stat(file);
    return new Response(Readable.toWeb(createReadStream(file)) as ReadableStream, {
      headers: { "Content-Type": "application/octet-stream", "Content-Length": String(size), "Content-Disposition": `attachment; filename="${name.replace(/[^\w.-]/g, "_")}"`, "Cache-Control": "private, no-store" },
    });
  } catch {
    return new Response("This file isn't available. Write to us with your payment ID.", { status: 404 });
  }
}
