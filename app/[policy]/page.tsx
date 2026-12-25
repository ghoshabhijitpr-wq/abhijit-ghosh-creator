import { notFound } from "next/navigation";
import { PageHeader } from "@/components/PageHeader";
import { legal } from "@/content/legal";
import { meta } from "@/lib/meta";

type P = { params: Promise<{ policy: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => Object.keys(legal).map((policy) => ({ policy }));
export async function generateMetadata({ params }: P) {
  const { policy } = await params;
  return legal[policy] ? meta(legal[policy].title, legal[policy].intro, `/${policy}`) : {};
}

export default async function Policy({ params }: P) {
  const doc = legal[(await params).policy];
  if (!doc) notFound();
  return (
    <>
      <PageHeader title={doc.title} intro={doc.intro} />
      <section className="bg-white py-16 lg:py-24"><div className="wrap max-w-[920px]! space-y-11">{doc.sections.map(([t, b]) => <section key={t}><h2 className="text-2xl">{t}</h2><p className="mt-3 max-w-[68ch] text-lg">{b}</p></section>)}</div></section>
    </>
  );
}
