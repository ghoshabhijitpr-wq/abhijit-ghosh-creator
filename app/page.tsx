import type { Metadata } from "next";
import Link from "next/link";
import type { CSSProperties } from "react";
import { LearnGrid } from "@/components/LearnGrid";
import { Magnetic, Reveal, RevealText, Unfold } from "@/components/motion";
import { ProductGrid } from "@/components/Store";
import { Proof } from "@/components/Proof";
import { ResourceList } from "@/components/ResourceList";
import { Sculpture } from "@/components/Sculpture";
import { SubscribeForm } from "@/components/Forms";
import { Videos } from "@/components/Videos";
import { opportunities } from "@/content/collaborate";
import { products } from "@/content/products";
import { site } from "@/content/site";
import { getVideos } from "@/lib/youtube";

export const revalidate = 3600;
export const metadata: Metadata = { alternates: { canonical: "/" } };

const at = (d: string) => ({ "--d": d }) as CSSProperties;

export default async function Home() {
  const videos = await getVideos();
  return (
    <>
      <section className="relative flex min-h-svh flex-col overflow-hidden bg-black text-soft">
        <div aria-hidden className="orb top-[-18%] right-[-10%] size-[min(1000px,130vw)] bg-[radial-gradient(circle,rgb(128_27_58/0.5),transparent_64%)]" />
        <div aria-hidden className="orb bottom-[-46%] left-[-16%] size-[min(820px,120vw)] bg-[radial-gradient(circle,rgb(101_15_43/0.55),transparent_66%)] [animation-delay:-13s]" />
        <Sculpture className="absolute inset-x-0 top-[52px] h-[50svh] lg:inset-y-0 lg:right-[-7%] lg:left-auto lg:h-full lg:w-[64%]" />
        <div aria-hidden className="absolute inset-0 bg-[linear-gradient(to_top,#090909_22%,transparent_62%)] lg:bg-[linear-gradient(to_right,rgb(9_9_9/0.72)_18%,transparent_58%)]" />
        <div className="wrap relative mt-auto pt-[44svh] pb-12 lg:my-auto lg:pt-32 lg:pb-20">
          <h1 className="h-xl">
            {["Build Wealth.", "Master Discipline.", "Become More."].map((l, i) => (
              <span key={l} className="line"><span style={{ "--i": i } as CSSProperties}>{l} </span></span>
            ))}
          </h1>
          <p className="fade mt-7 max-w-[50ch] text-[1.06rem] text-soft/80 lg:text-lg" style={at("0.65s")}>{site.description}</p>
          <div className="fade mt-9 flex flex-wrap gap-3" style={at("0.8s")}>
            <Magnetic><Link href="/learn" className="btn btn-primary max-sm:w-full">Explore the Learning Hub</Link></Magnetic>
            <Magnetic><Link href="/collaborate" className="btn btn-ghost max-sm:w-full">Work With Me</Link></Magnetic>
          </div>
        </div>
      </section>

      <section className="band overflow-hidden bg-white">
        <div className="wrap grid items-center gap-16 lg:grid-cols-[1.35fr_1fr] lg:gap-8">
          <div>
            <RevealText text="Knowledge Changes Everything. Action Changes Your Life." className="font-serif text-[clamp(2.7rem,6.2vw,5.7rem)]! leading-[1.02]! font-normal! tracking-[-0.03em]!" />
            <Reveal className="mt-12 max-w-[54ch] space-y-5 text-lg lg:ml-[14%]">
              <p>This platform is built around one simple belief: financial awareness, discipline and continuous learning can change the direction of your life.</p>
              <p>Here, you'll find practical knowledge, useful tools and resources designed to help you make smarter decisions and move forward with purpose.</p>
              <p className="pt-2"><Link href="/about" className="link font-semibold text-wine">Read the story behind it</Link></p>
            </Reveal>
          </div>
          <Unfold className="mx-auto w-[82%] max-w-[560px] lg:w-[112%]" />
        </div>
      </section>

      <section id="learn" className="band bg-paper">
        <div className="wrap">
          <div className="mb-14 grid items-end gap-6 lg:grid-cols-2">
            <RevealText text="The Learning Hub" className="h-lg" />
            <Reveal><p className="max-w-[46ch] text-lg text-ink/80 lg:ml-auto">Six subjects, each with plain explanations and one small action you can take today.</p></Reveal>
          </div>
          <LearnGrid />
        </div>
      </section>

      <section className="band relative overflow-hidden bg-coal text-soft">
        <div className="wrap relative">
          <div className="mb-14 flex flex-wrap items-end justify-between gap-8">
            <div>
              <RevealText text="Knowledge Worth Investing In." className="h-lg max-w-[13ch]" />
              <Reveal><p className="mt-6 max-w-[52ch] text-lg text-soft/75">Practical resources designed to help you learn faster, make informed decisions and build valuable skills.</p></Reveal>
            </div>
            <Link href="/products" className="btn btn-ghost">See all products</Link>
          </div>
          <Reveal><ProductGrid products={products.filter((p) => p.featured).slice(0, 4)} /></Reveal>
        </div>
      </section>

      <section className="band bg-white">
        <div className="wrap grid gap-14 lg:grid-cols-[1fr_1.7fr] lg:gap-20">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <RevealText text="Start Learning. Start Growing." className="h-lg" />
            <Reveal className="mt-6 max-w-[42ch]">
              <p className="mb-9 text-lg text-ink/80">Five free tools to use right now, no sign-up needed. Leave your email if you'd like to know about new ones.</p>
              <SubscribeForm />
            </Reveal>
          </div>
          <Reveal><ResourceList /></Reveal>
        </div>
      </section>

      <Videos videos={videos} />

      <section className="band relative overflow-hidden bg-burgundy text-soft">
        <div aria-hidden className="orb -top-[40%] right-[-12%] size-[900px] bg-[radial-gradient(circle,rgb(160_40_78/0.55),transparent_65%)]" />
        <div className="wrap relative grid gap-16 lg:grid-cols-[1.1fr_1fr] lg:gap-24">
          <div>
            <RevealText text="Let's Create Something Meaningful." className="h-xl" />
            <Reveal>
              <p className="mt-8 max-w-[48ch] text-lg text-soft/85">Have a product, service or idea that deserves the right audience? Let's explore how we can create meaningful collaborations through authentic content and thoughtful storytelling.</p>
              <div className="mt-10"><Magnetic><Link href="/collaborate#enquiry" className="btn btn-light">Discuss a Partnership</Link></Magnetic></div>
            </Reveal>
          </div>
          <Reveal className="self-end">
            <ul className="border-t border-soft/25">
              {opportunities.map((o) => <li key={o.title} className="border-b border-soft/25 py-3.5 font-display text-lg font-medium tracking-tight transition-[padding] duration-500 ease-out hover:pl-3">{o.title}</li>)}
            </ul>
          </Reveal>
        </div>
      </section>

      <Proof />

      <section id="contact" className="band bg-paper">
        <div className="wrap">
          <RevealText text="Two ways to get in touch" className="h-lg mb-14" />
          <div className="grid gap-px bg-ink/15 md:grid-cols-2">
            {[
              { t: "General enquiries", b: "Questions, help with a resource, or something you'd like to learn about.", h: "/contact", c: "Ask a question" },
              { t: "Business enquiries", b: "Sponsorships, brand collaborations, product reviews and commercial partnerships.", h: "/collaborate#enquiry", c: "Start a business enquiry" },
            ].map((x, i) => (
              <div key={x.t} className={`bg-paper py-8 ${i ? "md:pl-12" : "md:pr-12"}`}>
                <h3 className="h-md">{x.t}</h3>
                <p className="mt-3 max-w-[40ch] text-lg text-ink/80">{x.b}</p>
                <Link href={x.h} className={`btn mt-8 ${i ? "btn-primary" : "btn-ghost"}`}>{x.c}</Link>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
