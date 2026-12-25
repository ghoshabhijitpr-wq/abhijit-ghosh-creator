import "server-only";
import { site } from "@/content/site";
import { featuredVideos, type Video } from "@/content/videos";

const decode = (s: string) =>
  s.replace(/&quot;/g, '"').replace(/&#39;|&apos;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&");

/** Hand-picked videos first, then the latest uploads from the channel's public feed (refreshed hourly). */
export async function getVideos(limit = 6): Promise<Video[]> {
  let latest: Video[] = [];
  if (site.youtubeChannelId) {
    try {
      const res = await fetch(`https://www.youtube.com/feeds/videos.xml?channel_id=${encodeURIComponent(site.youtubeChannelId)}`, { next: { revalidate: 3600 }, signal: AbortSignal.timeout(8000) });
      if (res.ok) {
        latest = (await res.text()).split("<entry>").slice(1).flatMap((e) => {
          const id = e.match(/<yt:videoId>([\w-]+)</)?.[1];
          const title = e.match(/<title>([^<]*)</)?.[1];
          return id && title ? [{ id, title: decode(title) }] : [];
        });
      }
    } catch {
      // The feed is a bonus. Featured videos still show if YouTube can't be reached.
    }
  }
  const seen = new Set<string>();
  return [...featuredVideos, ...latest].filter((v) => !seen.has(v.id) && seen.add(v.id)).slice(0, limit);
}
