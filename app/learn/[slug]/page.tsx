import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHeader } from "@/components/PageHeader";
import { ProductGrid } from "@/components/Store";
import { Reveal, RevealText } from "@/components/motion";
import { categories, getCategory } from "@/content/categories";
import { products } from "@/content/products";
import { getResource } from "@/content/resources";
import { meta } from "@/lib/meta";

type P = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => categories.map(({ slug }) => ({ slug }));
export async function generateMetadata({ params }: P) {
  const c = getCategory((await params).slug);
  return c ? meta(c.title, c.summary, `/learn/${c.slug}`) : {};
}

export default async function Category({ params }: P) {
  const c = getCategory((await params).slug);
  if (!c) notFound();
  const free = getResource(c.resource)!;
  const related = products.filter((p) => p.category === c.title).slice(0, 4);
  const next = categories[(categories.indexOf(c) + 1) % categories.length];
  return (
    <>
      <PageHeader title={c.title} intro={c.intro} art={c.art} />
      <section className="band bg-white">
        <div className="wrap">
          {c.topics.map((t) => (
            <Reveal key={t.title}>
              <article className="grid gap-5 border-t border-ink/15 py-10 lg:grid-cols-[1fr_1.5fr] lg:gap-20 lg:py-14">
                <h2 className="text-[clamp(1.6rem,2.8vw,2.4rem)]">{t.title}</h2>
                <div className="max-w-[60ch]">
                  <p className="text-lg">{t.body}</p>
                  <p className="mt-6 bg-paper p-5"><strong className="block text-wine">Try this today</strong>{t.action}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>
      <section className="bg-burgundy py-16 text-soft lg:py-20">
        <div className="wrap flex flex-wrap items-center justify-between gap-8">
          <div><h2 className="text-[clamp(1.7rem,3.2vw,2.8rem)]">{free.title}</h2><p className="mt-3 max-w-[50ch] text-lg text-soft/85">{free.summary}</p></div>
          <Link href={`/resources/${free.slug}`} className="btn btn-light">{free.cta}</Link>
        </div>
      </section>
      {related.length > 0 && (
        <section className="band bg-coal text-soft"><div className="wrap"><RevealText text="Go deeper" className="h-lg mb-14" /><ProductGrid products={related} /></div></section>
      )}
      <section className="bg-paper py-16 lg:py-20"><div className="wrap"><p className="text-ink/75">Next subject</p><Link href={`/learn/${next.slug}`} className="link mt-2 inline-block font-display text-[clamp(1.9rem,4.5vw,3.8rem)] leading-tight font-semibold tracking-[-0.035em]">{next.title}</Link></div></section>
    </>
  );
}
