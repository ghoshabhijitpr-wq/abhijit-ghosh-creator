import Link from "next/link";
import { categories } from "@/content/categories";
import { Art } from "./Art";
import { Reveal } from "./motion";

const looks = [
  "bg-black text-soft lg:col-span-7 [--art:#a3274d]",
  "bg-white text-ink lg:col-span-5 [--art:#650f2b]",
  "bg-white text-ink lg:col-span-5 [--art:#801b3a]",
  "bg-burgundy text-soft lg:col-span-7 [--art:#f1eeee]",
  "bg-[#ebe8e6] text-ink lg:col-span-7 [--art:#650f2b]",
  "bg-coal text-soft lg:col-span-5 [--art:#a3274d]",
];

export function LearnGrid() {
  return (
    <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-12 lg:gap-5">
      {categories.map((c, i) => (
        <li key={c.slug} className={looks[i].split(" ").filter((k) => k.startsWith("lg:")).join(" ")}>
          <Reveal className="h-full" delay={(i % 2) * 0.08}>
            <Link href={`/learn/${c.slug}`} className={`group relative flex h-full min-h-[320px] lg:min-h-[400px] flex-col justify-between overflow-hidden rounded-[4px] p-7 transition-[transform,box-shadow] duration-700 ease-out hover:-translate-y-1.5 hover:shadow-[0_34px_60px_-30px_rgb(9_9_9/0.55)] sm:p-9 ${looks[i].split(" ").filter((k) => !k.startsWith("lg:")).join(" ")}`}>
              <div className="relative z-10">
                <h3 className="h-md">{c.title}</h3>
                <p className="mt-3 max-w-[34ch] opacity-80">{c.summary}</p>
              </div>
              <div className="mt-8 flex items-end justify-between gap-4">
                <ul className="relative z-10 shrink-0 space-y-1 text-[0.95rem]">
                  {c.topics.map((t) => <li key={t.title}>{t.title}</li>)}
                </ul>
                <Art kind={c.art} className="-mr-3 -mb-3 w-[48%] max-w-[300px] shrink text-(--art)" />
              </div>
            </Link>
          </Reveal>
        </li>
      ))}
    </ul>
  );
}
