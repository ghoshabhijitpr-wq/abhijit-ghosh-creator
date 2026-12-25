import Image from "next/image";
import Link from "next/link";
import type { Video } from "@/content/videos";
import { site } from "@/content/site";
import { Mark } from "./Brand";
import { Reveal, RevealText } from "./motion";

export function Videos({ videos }: { videos: Video[] }) {
  const yt = site.social.youtube;
  return (
    <section id="watch" className="band bg-paper">
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <RevealText text="Watch. Learn. Apply." className="h-lg" />
          {yt && <a href={`${yt}?sub_confirmation=1`} target="_blank" rel="noreferrer" className="btn btn-primary">Subscribe on YouTube</a>}
        </div>
        {videos.length ? (
          <ul className="mt-14 grid gap-x-6 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
            {videos.map((v, i) => (
              <li key={v.id} className={i === 0 ? "md:col-span-2 lg:row-span-2" : ""}>
                <a href={`https://www.youtube.com/watch?v=${v.id}`} target="_blank" rel="noreferrer" className="group block">
                  <span className="relative block aspect-video overflow-hidden bg-coal">
                    <Image src={`https://i.ytimg.com/vi/${v.id}/hqdefault.jpg`} alt="" fill sizes={i === 0 ? "(min-width:1024px) 66vw, 100vw" : "(min-width:1024px) 33vw, 100vw"} className="object-cover transition-transform duration-1000 ease-out group-hover:scale-105" />
                  </span>
                  <h3 className={`mt-4 ${i === 0 ? "h-md" : "text-xl"}`}>{v.title}</h3>
                  <span className="link mt-2 inline-block font-semibold text-wine">Watch on YouTube</span>
                </a>
              </li>
            ))}
          </ul>
        ) : (
          <Reveal className="mt-12">
            <div className="relative grid min-h-[min(56vw,520px)] items-end overflow-hidden bg-coal p-6 text-soft sm:p-12">
              <div aria-hidden className="orb -right-[8%] -bottom-[60%] size-[760px] bg-[radial-gradient(circle,rgb(128_27_58/0.75),transparent_65%)]" />
              <Mark className="absolute -right-[6%] top-1/2 h-[128%] -translate-y-1/2 text-soft/14" />
              <div className="relative max-w-xl">
                <h3 className="h-md sm:text-4xl">The first episodes are on their way.</h3>
                <p className="mt-4 text-soft/75">Money, discipline and digital skills, one clear idea per video. Each new episode will appear here as it's published.</p>
                <Link href="/resources#subscribe" className="btn btn-light mt-7">Tell me when it starts</Link>
              </div>
            </div>
          </Reveal>
        )}
      </div>
    </section>
  );
}
