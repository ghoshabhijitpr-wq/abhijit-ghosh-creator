import Link from "next/link";
import { notFound } from "next/navigation";
import { BuyBox, Cover, ProductGrid } from "@/components/Store";
import { Reveal, RevealText } from "@/components/motion";
import { getProduct, products } from "@/content/products";
import { meta } from "@/lib/meta";
import { siteUrl } from "@/lib/url";

type P = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => products.map(({ slug }) => ({ slug }));
export async function generateMetadata({ params }: P) {
  const p = getProduct((await params).slug);
  return p ? meta(p.title, p.summary, `/products/${p.slug}`) : {};
}

export default async function ProductPage({ params }: P) {
  const p = getProduct((await params).slug);
  if (!p) notFound();
  const others = [...products].filter((x) => x !== p).sort((a, b) => Number(b.category === p.category) - Number(a.category === p.category)).slice(0, 4);
  const ld = {
    "@context": "https://schema.org", "@type": "Product", name: p.title, description: p.description, category: p.category,
    offers: { "@type": "Offer", price: p.price, priceCurrency: "INR", availability: "https://schema.org/InStock", url: `${siteUrl()}/products/${p.slug}` },
  };
  return (
    <>
      {p.status === "live" && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld).replace(/</g, "\\u003c") }} />}
      <section className="relative overflow-hidden bg-black text-soft">
        <div aria-hidden className="orb top-[2%] left-[-14%] size-[900px] bg-[radial-gradient(circle,rgb(128_27_58/0.6),transparent_64%)]" />
        <div className="wrap relative grid items-center gap-14 pt-32 pb-24 lg:grid-cols-[1fr_1.1fr] lg:gap-24 lg:pt-36">
          <div className="group fade grid place-items-center py-6"><Cover product={p} className="w-[72%] max-w-[400px]" /></div>
          <div>
            <p className="text-soft/75"><Link href="/products" className="link">All products</Link></p>
            <h1 className="mt-6 text-[clamp(2.3rem,4.8vw,4.2rem)]">{p.title}</h1>
            <p className="mt-6 max-w-[54ch] text-lg text-soft/80">{p.description}</p>
            <p className="mt-6 mb-9 font-semibold">{p.format} in {p.category}</p>
            <BuyBox product={p} />
          </div>
        </div>
      </section>
      <section className="band bg-white">
        <div className="wrap grid gap-16 lg:grid-cols-[1.4fr_1fr] lg:gap-24">
          <Reveal>
            <h2 className="h-lg">What it covers</h2>
            <ul className="mt-9 border-t border-ink/15">{p.contents.map((c) => <li key={c} className="border-b border-ink/15 py-5 font-serif text-[1.45rem] leading-snug">{c}</li>)}</ul>
          </Reveal>
          <Reveal className="self-start bg-paper p-8 sm:p-10">
            <h2 className="h-md">Made for you if</h2>
            <ul className="mt-5 space-y-3 text-lg">{p.audience.map((a) => <li key={a}>{a}.</li>)}</ul>
            <p className="mt-8 border-t border-ink/15 pt-6 text-[0.95rem] text-ink/75">For education only. It isn't personal financial advice and doesn't promise results. See the <Link href="/refunds" className="link">refund policy</Link>.</p>
          </Reveal>
        </div>
      </section>
      <section className="band bg-coal text-soft"><div className="wrap"><RevealText text="More from the library" className="h-lg mb-14" /><ProductGrid products={others} /></div></section>
    </>
  );
}
