import Link from "next/link";
import { milestones, testimonials } from "@/content/proof";
import { Reveal, RevealText } from "./motion";

/** Shows real feedback when it exists, and says so plainly when it doesn't. */
export function Proof() {
  return (
    <section className="band bg-white">
      <div className="wrap">
        {testimonials.length || milestones.length ? (
          <>
            <RevealText text="What people say" className="h-lg" />
            {milestones.length > 0 && (
              <dl className="mt-12 flex flex-wrap gap-x-16 gap-y-8">
                {milestones.map((m) => <div key={m.label}><dt>{m.label}, {m.asOf}</dt><dd className="font-display text-5xl font-semibold tracking-tight">{m.value}</dd></div>)}
              </dl>
            )}
            <ul className="mt-14 columns-1 gap-12 md:columns-2">
              {testimonials.map((t) => (
                <li key={t.quote} className="mb-12 break-inside-avoid">
                  <blockquote className="font-serif text-[1.7rem] leading-snug">{t.quote}</blockquote>
                  <p className="mt-4"><strong>{t.name}</strong><br />{t.context}</p>
                </li>
              ))}
            </ul>
          </>
        ) : (
          <div className="grid items-end gap-8 lg:grid-cols-[1.4fr_1fr]">
            <RevealText text="Real feedback only, and it starts with you." className="h-lg max-w-[17ch]" />
            <Reveal>
              <p className="max-w-[46ch] text-lg text-ink/80">This platform is new. Reviews and milestones will be published here once they're genuine and shared with permission.</p>
              <Link href="/contact" className="link mt-5 inline-block font-semibold text-wine">Used a resource? Share what you think</Link>
            </Reveal>
          </div>
        )}
      </div>
    </section>
  );
}
