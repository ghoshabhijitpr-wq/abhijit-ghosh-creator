import Link from "next/link";
import { notFound } from "next/navigation";
import { SubscribeForm } from "@/components/Forms";
import { PageHeader } from "@/components/PageHeader";
import { Budget, Checklist, Tracker } from "@/components/Tools";
import { getResource, resources } from "@/content/resources";
import { meta } from "@/lib/meta";

type P = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => resources.map(({ slug }) => ({ slug }));
export async function generateMetadata({ params }: P) {
  const r = getResource((await params).slug);
  return r ? meta(r.title, r.summary, `/resources/${r.slug}`) : {};
}

export default async function ResourcePage({ params }: P) {
  const r = getResource((await params).slug);
  if (!r) notFound();
  return (
    <>
      <PageHeader title={r.title} intro={r.summary} art={r.art} />
      <section className="bg-paper py-16 lg:py-24">
        <div className={r.type === "budget" ? "wrap" : "wrap max-w-[920px]!"}>
          {r.type === "checklist" && <Checklist id={r.slug} groups={r.groups} />}
          {r.type === "budget" && <Budget />}
          {r.type === "tracker" && <Tracker habits={r.habits} />}
          {r.type === "guide" && (
            <article className="space-y-14">
              {r.sections.map((s) => (
                <section key={s.title}>
                  <h2 className="text-[clamp(1.5rem,2.6vw,2.2rem)]">{s.title}</h2>
                  <p className="mt-4 max-w-[66ch] text-lg">{s.body}</p>
                  {s.points && s.points.length > 0 && <ul className="mt-5 max-w-[66ch] list-disc space-y-2 pl-5 marker:text-wine">{s.points.map((p) => <li key={p}>{p}</li>)}</ul>}
                </section>
              ))}
            </article>
          )}
        </div>
      </section>
      <section className="no-print bg-white py-16 lg:py-24">
        <div className="wrap grid gap-12 lg:grid-cols-2 lg:gap-24">
          <div><h2 className="text-[clamp(1.7rem,3.2vw,2.8rem)]">More like this, by email</h2><div className="mt-7 max-w-lg"><SubscribeForm /></div></div>
          <div>
            <h2 className="h-md">Other free resources</h2>
            <ul className="mt-5">{resources.filter((x) => x !== r).map((x) => <li key={x.slug}><Link href={`/resources/${x.slug}`} className="block border-b border-ink/15 py-3.5 text-lg transition-[padding] duration-500 ease-out hover:pl-2">{x.title}</Link></li>)}</ul>
          </div>
        </div>
      </section>
    </>
  );
}
