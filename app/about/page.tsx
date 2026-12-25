import { asset } from "@/lib/url";
import Image from "next/image";
import Link from "next/link";
import { Mark } from "@/components/Brand";
import { Reveal, RevealText } from "@/components/motion";
import { site } from "@/content/site";
import { meta } from "@/lib/meta";

export const metadata = meta("About", "Who Abhijit Ghosh is, and why this platform for money, discipline and digital skills exists.", "/about");

const background: [string, string][] = [
  ["MBA, Transport and Logistics Management", "IISWBM, Calcutta University, 2026"],
  ["BBA, Marketing", "Cyber Research & Training Institute, Burdwan University, 2024"],
  ["Bronze Winner, Global Challenge", "Council of Supply Chain Management Professionals (CSCMP)"],
  ["Author of Lean and Green", "A LinkedIn newsletter on automation, lean operations and green logistics"],
  ["Continued learning", "Generative AI in Supply Chains, Power BI, Advanced Excel, Lean Management"],
];

export default function About() {
  return (
    <>
      <section className="relative overflow-hidden bg-black text-soft">
        <div className="wrap grid gap-12 pt-36 pb-20 lg:grid-cols-[1.2fr_1fr] lg:items-end lg:gap-16 lg:pt-40 lg:pb-28">
          <div>
            <h1 className="h-xl">{["Learning first.", "Sharing what", "works."].map((l, i) => <span key={l} className="line"><span style={{ "--i": i } as React.CSSProperties}>{l} </span></span>)}</h1>
            <p className="fade mt-8 max-w-[46ch] text-lg text-soft/80">I'm Abhijit Ghosh, from Kolkata. I work in procurement, and I'm building this platform to make money, discipline and digital skills easier to understand and easier to act on.</p>
          </div>
          <div className="fade relative aspect-[4/5] overflow-hidden bg-burgundy">
            {site.portrait ? (
              <Image src={asset(site.portrait)} alt={`Portrait of ${site.name}`} fill priority sizes="(min-width:1024px) 42vw, 100vw" className="object-cover" />
            ) : (
              <div aria-hidden className="absolute inset-0 bg-[radial-gradient(90%_70%_at_70%_20%,#801b3a,#650f2b_45%,#1d060d)]">
                <Mark className="absolute top-[6%] left-[12%] w-[118%] text-soft/22" />
                <p className="absolute bottom-[6%] left-[8%] font-serif text-[clamp(6rem,13vw,12rem)] leading-[0.8] tracking-[-0.06em]">AG</p>
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="band bg-white">
        <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.5fr] lg:gap-20">
          <RevealText text="What a thing really costs" className="h-lg max-w-[10ch]" />
          <Reveal className="max-w-[62ch] space-y-6 text-lg">
            <p>My training is in supply chains. The work comes down to a few honest questions. What does this really cost? Where is the waste? What happens if we do nothing?</p>
            <p>Those questions are just as useful at home. A budget is a flow of money. A habit is a process. Small losses you never measure add up in both.</p>
            <p>I've also seen what simple technology can do. As a logistics intern, I built digital tools that replaced manual registers, including an expiry tracker with an AI chatbot. You don't need to be an engineer to make technology useful. You need a clear problem.</p>
          </Reveal>
        </div>
      </section>

      <section className="band bg-burgundy text-soft">
        <div className="wrap">
          <RevealText as="p" text="I'm not a financial expert, and I won't pretend to be one. I'm a careful learner who shares the working, not just the answer." className="max-w-[24ch] font-serif text-[clamp(2.1rem,4.6vw,4.3rem)] leading-[1.1] tracking-[-0.02em]" />
        </div>
      </section>

      <section className="band bg-paper">
        <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.5fr] lg:gap-20">
          <RevealText text="What you can expect" className="h-lg max-w-[10ch]" />
          <Reveal className="grid gap-x-12 gap-y-10 sm:grid-cols-2">
            {[
              ["Plain language", "If an idea can't be explained simply, it isn't ready to be shared."],
              ["Something to do", "Every lesson ends in a small action, because reading alone changes little."],
              ["Clear disclosure", "Sponsored and affiliate content is always labelled."],
              ["No promises of riches", "You'll see effort, risk and cost next to every opportunity."],
            ].map(([t, b]) => <div key={t}><h3 className="text-xl">{t}</h3><p className="mt-2 text-ink/80">{b}</p></div>)}
          </Reveal>
        </div>
      </section>

      <section className="band bg-white">
        <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.5fr] lg:gap-20">
          <div>
            <RevealText text="Background" className="h-lg" />
            {site.social.linkedin && <a href={site.social.linkedin} target="_blank" rel="noreferrer" className="link mt-6 inline-block font-semibold text-wine">Full profile on LinkedIn</a>}
          </div>
          <Reveal>
            <dl className="border-t border-ink/15">
              {background.map(([t, b]) => <div key={t} className="border-b border-ink/15 py-5"><dt className="font-display text-xl font-semibold tracking-tight">{t}</dt><dd className="mt-1 text-ink/75">{b}</dd></div>)}
            </dl>
            <div className="mt-12 flex flex-wrap gap-3"><Link href="/learn" className="btn btn-primary">Explore the Learning Hub</Link><Link href="/contact" className="btn btn-ghost">Get in touch</Link></div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
