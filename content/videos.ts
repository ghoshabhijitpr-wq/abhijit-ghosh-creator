/**
 * Hand-picked videos, shown first. Copy the id from the YouTube link:
 * https://www.youtube.com/watch?v=THIS_PART
 *
 *   { id: "THIS_PART", title: "Video title" }
 *
 * Latest uploads are added after these once `youtubeChannelId` is set in site.ts.
 */
export type Video = { id: string; title: string };
export const featuredVideos: Video[] = [];
