import Link from "next/link";
import { EnquiryForm } from "@/components/Forms";
import { PageHeader } from "@/components/PageHeader";
import { Magnetic, Reveal, RevealText } from "@/components/motion";
import { categories } from "@/content/categories";
import { audience, opportunities, pastCollaborations } from "@/content/collaborate";
import { site } from "@/content/site";
import { meta } from "@/lib/meta";

export const metadata = meta("Brand Collaborations", "Partnership information, content categories and a direct enquiry form for brands and companies.", "/collaborate");

export default function Collaborate() {
  const known = audience.some((a) => a.value);
  return (
    <>
      <PageHeader title="Let's Create Something Meaningful." intro="Thoughtful partnerships for brands in finance, technology, education and productivity.">
        <div className="flex flex-wrap items-center gap-x-8 gap-y-5"><Magnetic><a href="#enquiry" className="btn btn-primary">Discuss a Partnership</a></Magnetic><a href={`mailto:${site.email}`} className="link font-semibold">{site.email}</a></div>
      </PageHeader>

      <section className="band bg-white">
        <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.5fr] lg:gap-20">
          <RevealText text="Who you'd be working with" className="h-lg max-w-[11ch]" />
          <Reveal className="max-w-[62ch] space-y-6 text-lg">
            <p>I'm {site.name}, a Kolkata-based creator building an educational platform around personal finance, discipline and digital skills, with YouTube at its centre.</p>
            <p>I hold an MBA in Transport and Logistics Management and a BBA in Marketing, and I work in procurement. I know the buyer's side of the table: clear scope, fair terms, delivery on time.</p>
            <p>I've built working digital tools, including one with an AI chatbot, so technology gets reviewed by someone who uses it.</p>
            <p><Link href="/about" className="link font-semibold text-wine">Read the full background</Link></p>
          </Reveal>
        </div>
      </section>

      <section className="band bg-coal text-soft">
        <div className="wrap">
          <RevealText text="Ways to work together" className="h-lg mb-14" />
          <Reveal><ul className="grid gap-x-16 md:grid-cols-2">{opportunities.map((o) => <li key={o.title} className="border-t border-soft/18 py-7"><h3 className="text-[1.35rem]">{o.title}</h3><p className="mt-2 max-w-[46ch] text-soft/75">{o.body}</p></li>)}</ul></Reveal>
        </div>
      </section>

      <section className="band bg-paper">
        <div className="wrap grid gap-16 lg:grid-cols-2 lg:gap-24">
          <Reveal>
            <h2 className="h-lg">Content categories</h2>
            <ul className="mt-9 border-t border-ink/15">{categories.map((c) => <li key={c.slug} className="border-b border-ink/15"><Link href={`/learn/${c.slug}`} className="block py-4 font-display text-xl font-semibold tracking-tight transition-[padding] duration-500 ease-out hover:pl-3">{c.title}</Link></li>)}</ul>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="h-lg">Audience</h2>
            <dl className="mt-9 border-t border-ink/15">{audience.map((a) => <div key={a.label} className="flex flex-wrap items-baseline justify-between gap-x-6 border-b border-ink/15 py-4"><dt className="text-lg">{a.label}</dt><dd className={a.value ? "font-display text-xl font-semibold" : "text-ink/70"}>{a.value ?? "Available after launch"}</dd></div>)}</dl>
            {!known && <p className="mt-6 max-w-[48ch] text-ink/75">The channel is new. Figures will come straight from YouTube Studio, and current numbers can be shared during a conversation.</p>}
          </Reveal>
        </div>
      </section>

      {pastCollaborations.length > 0 && (
        <section className="band bg-white"><div className="wrap"><h2 className="h-lg">Previous collaborations</h2><ul className="mt-10 grid gap-8 md:grid-cols-3">{pastCollaborations.map((c) => <li key={c.brand} className="border-t border-ink/15 pt-5"><h3 className="text-xl">{c.url ? <a className="link" href={c.url}>{c.brand}</a> : c.brand}</h3><p className="mt-2 text-ink/75">{c.work}</p></li>)}</ul></div></section>
      )}

      <section id="enquiry" className="band bg-burgundy text-soft">
        <div className="wrap grid gap-14 lg:grid-cols-[1fr_1.5fr] lg:gap-20">
          <div>
            <h2 className="h-lg">Tell me about your project</h2>
            <p className="mt-6 max-w-[40ch] text-lg text-soft/85">A few details are enough to start. If it's a good fit for the audience, we'll talk through ideas, timing and terms.</p>
            <address className="mt-10 space-y-2 text-lg not-italic"><a href={`mailto:${site.email}`} className="link font-semibold break-all">{site.email}</a></address>
          </div>
          <EnquiryForm kind="business" button="Send enquiry" />
        </div>
      </section>
    </>
  );
}
