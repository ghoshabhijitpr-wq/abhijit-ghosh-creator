"use client";
import { asset } from "@/lib/url";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { inr, type Product } from "@/content/products";
import { site } from "@/content/site";
import { Art } from "./Art";
import { Mark } from "./Brand";
import { SubscribeForm } from "./Forms";

const tones = {
  black: "bg-[linear-gradient(115deg,#1c1719,#090909_55%)] text-soft ring-1 ring-inset ring-soft/15",
  wine: "bg-[linear-gradient(115deg,#801b3a,#650f2b_60%)] text-soft",
  paper: "bg-[linear-gradient(115deg,#fff,#f1eeee_70%)] text-ink",
};

export function Cover({ product, className = "" }: { product: Product; className?: string }) {
  const { cover, image, title, format } = product;
  return (
    <div className={`stage ${className}`} aria-hidden>
      <div className="book aspect-[3/4]">
        <div className={`absolute inset-0 flex flex-col justify-between overflow-hidden rounded-r-[3px] p-[8%] ${tones[cover.tone]}`}>
          {image ? <Image src={asset(image)} alt="" fill sizes="(min-width:1024px) 22vw, 60vw" className="object-cover" /> : (
            <>
              <p className="max-w-[92%] pl-[4%] font-serif text-[11.5cqw] leading-[1.08] tracking-tight">{title}</p>
              <Art kind={cover.art} className={`w-full ${cover.tone === "paper" ? "text-burgundy" : cover.tone === "black" ? "text-wine brightness-140" : "text-soft"}`} />
              <p className="flex items-center justify-between pl-[4%] text-[max(13px,4.6cqw)]"><span>{format}</span><Mark className="size-[11cqw]" /></p>
            </>
          )}
          <span className="absolute inset-y-0 left-[4%] w-px bg-black/25 shadow-[1px_0_0_rgb(255_255_255/0.14)]" />
        </div>
      </div>
    </div>
  );
}

function Card({ p }: { p: Product }) {
  return (
    <article className="group flex h-full flex-col">
      <Link href={`/products/${p.slug}`} tabIndex={-1} aria-hidden className="grid place-items-center bg-[radial-gradient(circle_at_50%_35%,rgb(128_27_58/0.32),transparent_70%)] bg-soft/4 px-6 py-10"><Cover product={p} className="w-[66%] max-w-[230px]" /></Link>
      <p className="mt-5 text-sm text-soft/65">{p.category}</p>
      <h3 className="mt-1.5 text-xl"><Link href={`/products/${p.slug}`} className="hover:underline underline-offset-4 decoration-1">{p.title}</Link></h3>
      <p className="mt-2 text-[0.96rem] text-soft/70">{p.summary}</p>
      <div className="mt-auto flex items-center justify-between gap-3 pt-5">
        <p className="font-display text-lg font-semibold">{inr(p.price)}</p>
        <Link href={`/products/${p.slug}#buy`} className="btn btn-ghost min-h-11 px-4 text-[0.92rem]">{p.status === "live" ? "Buy now" : "Get notified"}<span className="sr-only"> : {p.title}</span></Link>
      </div>
    </article>
  );
}

export function ProductGrid({ products, filter = false }: { products: Product[]; filter?: boolean }) {
  const [active, setActive] = useState("All");
  const cats = ["All", ...new Set(products.map((p) => p.category))];
  const shown = active === "All" ? products : products.filter((p) => p.category === active);
  return (
    <>
      {filter && (
        <div role="group" aria-label="Filter by category" className="-mx-5 mb-12 flex gap-2 overflow-x-auto px-5 pb-2 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:px-0">
          {cats.map((c) => (
            <button key={c} type="button" aria-pressed={active === c} onClick={() => setActive(c)} className="relative min-h-11 shrink-0 rounded-[4px] px-4 text-[0.95rem] font-semibold whitespace-nowrap text-soft/75 ring-1 ring-inset ring-soft/20 transition-colors hover:text-soft aria-pressed:text-white">
              {active === c && <motion.span layoutId="filter" className="absolute inset-0 -z-0 rounded-[4px] bg-wine" transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }} />}
              <span className="relative">{c}</span>
            </button>
          ))}
          <p className="sr-only" role="status">{shown.length} products shown</p>
        </div>
      )}
      <ul className="grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-4">
        <AnimatePresence mode="popLayout" initial={false}>
          {shown.map((p) => (
            <motion.li key={p.slug} layout initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.45 }}><Card p={p} /></motion.li>
          ))}
        </AnimatePresence>
      </ul>
    </>
  );
}

type Paid = { razorpay_order_id: string; razorpay_payment_id: string; razorpay_signature: string };
type Razorpay = new (o: object) => { open(): void };

const loadCheckout = () =>
  new Promise<Razorpay>((resolve, reject) => {
    const get = () => (window as unknown as { Razorpay?: Razorpay }).Razorpay;
    if (get()) return resolve(get()!);
    const s = document.createElement("script");
    s.src = "https://checkout.razorpay.com/v1/checkout.js";
    s.onload = () => (get() ? resolve(get()!) : reject());
    s.onerror = () => { s.remove(); reject(); };
    document.head.append(s);
  });

export function BuyBox({ product }: { product: Product }) {
  const [busy, setBusy] = useState(false);
  const [note, setNote] = useState("");
  const [url, setUrl] = useState("");

  async function buy() {
    setBusy(true);
    setNote("");
    const send = (path: string, body: object) => fetch(path, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) }).then((r) => r.json());
    try {
      const order = await send("/api/checkout", { slug: product.slug });
      if (!order.ok) { setNote(order.message); return setBusy(false); }
      const Checkout = await loadCheckout();
      new Checkout({
        key: order.key, order_id: order.orderId, amount: order.amount, currency: "INR",
        name: site.name, description: product.title, theme: { color: "#650F2B" },
        modal: { ondismiss: () => setBusy(false) },
        handler: async (paid: Paid) => {
          const r = await send("/api/checkout/verify", paid).catch(() => null);
          setBusy(false);
          if (r?.ok) setUrl(r.url);
          else setNote(`Your payment went through, but the download didn't open. Email ${site.email} with payment ID ${paid.razorpay_payment_id}.`);
        },
      }).open();
    } catch {
      setNote("Checkout couldn't open. You haven't been charged. Check your connection and try again.");
      setBusy(false);
    }
  }

  return (
    <div id="buy" className="border-t border-soft/20 pt-7">
      <p className="font-display text-4xl font-semibold tracking-tight">{inr(product.price)}</p>
      {product.status === "live" ? (
        <div className="mt-6" aria-live="polite">
          {url ? (
            <><p className="mb-4 font-semibold">Payment confirmed. Your link works for 7 days.</p><a href={url} className="btn btn-primary">Open your purchase</a></>
          ) : (
            <><button type="button" onClick={buy} disabled={busy} className="btn btn-primary w-full sm:w-auto sm:min-w-64">{busy ? "Opening checkout…" : "Buy now"}</button><p className="mt-3 text-sm text-soft/70">Secure payment by Razorpay. UPI, cards and net banking.</p></>
          )}
          {note && <p className="mt-4 font-semibold">{note}</p>}
        </div>
      ) : (
        <div className="mt-2">
          <p className="mb-6 text-soft/75">Planned price. In the making, so there's nothing to pay today.</p>
          <SubscribeForm label="Hear when it's ready" button="Notify me" source={product.title} />
        </div>
      )}
    </div>
  );
}
