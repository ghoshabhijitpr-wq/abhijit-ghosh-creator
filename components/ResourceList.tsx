import Link from "next/link";
import { resources } from "@/content/resources";
import { Art } from "./Art";

export function ResourceList() {
  return (
    <ul className="border-t border-ink/15">
      {resources.map((r) => (
        <li key={r.slug} className="border-b border-ink/15">
          <Link href={`/resources/${r.slug}`} className="group relative grid items-center gap-x-8 gap-y-3 py-6 transition-[padding] duration-700 ease-out sm:grid-cols-[110px_1fr_auto] sm:hover:pl-5">
            <span aria-hidden className="absolute inset-0 origin-left scale-x-0 bg-paper transition-transform duration-700 ease-out group-hover:scale-x-100" />
            <Art kind={r.art} className="relative hidden w-full text-wine sm:block" />
            <span className="relative">
              <span className="block font-display text-xl font-semibold tracking-tight sm:text-2xl">{r.title}</span>
              <span className="mt-1.5 block max-w-[52ch] text-ink/75">{r.summary}</span>
            </span>
            <span className="relative font-semibold text-wine sm:pr-5"><span className="link">{r.cta}</span></span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
