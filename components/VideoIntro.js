import { site } from "@/data/site";
import { MediaVideo } from "./MediaFrame";

/** Renders only when a video is configured in data/site.js (site.video.src). */
export default function VideoIntro() {
  const v = site.video;
  if (!v?.src) return null;
  return (
    <section aria-label="Introduction video" className="mx-auto max-w-5xl px-4 pb-20 sm:px-6 md:pb-32">
      <MediaVideo src={v.src} poster={v.poster} title={v.title} width={v.width} height={v.height} />
    </section>
  );
}
