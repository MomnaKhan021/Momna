import { asset } from "@/data/site";

/**
 * Never-cropped media. The full image (or video) is always shown with object-contain, sitting on a
 * blurred, enlarged copy of itself so any leftover space looks intentional at every screen size.
 * Pass width/height of the source so the frame keeps its natural proportions (no layout shift).
 */
export function MediaFrame({ src, alt, width, height, className = "", maxHeight = "none", priority = false, onError, srcSet = "", sizes = "(max-width: 640px) 92vw, 480px" }) {
  const url = asset(src);
  const set = srcSet
    ? srcSet
        .split(",")
        .map((x) => {
          const [p, w] = x.trim().split(/\s+/);
          return `${asset(p)} ${w}`;
        })
        .join(", ")
    : undefined;
  return (
    <div
      className={`relative isolate w-full overflow-hidden rounded-2xl border border-line bg-raise ${className}`}
      style={{ aspectRatio: `${width} / ${height}`, maxHeight }}
    >
      <img
        src={url}
        alt=""
        aria-hidden="true"
        width={width}
        height={height}
        loading="lazy"
        decoding="async"
        className="absolute inset-0 -z-10 h-full w-full scale-125 object-cover opacity-50 blur-2xl"
      />
      <img
        src={url}
        alt={alt}
        width={width}
        height={height}
        srcSet={set}
        onError={onError}
        sizes={set ? sizes : undefined}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        className="mx-auto h-full w-full object-contain"
      />
    </div>
  );
}

/** Video with the same rules: full frame visible, native controls, mobile inline playback. */
export function MediaVideo({ src, poster = "", title, width = 1920, height = 1080, className = "" }) {
  return (
    <div
      className={`relative isolate w-full overflow-hidden rounded-2xl border border-line bg-black ${className}`}
      style={{ aspectRatio: `${width} / ${height}` }}
    >
      <video
        className="h-full w-full object-contain"
        controls
        playsInline
        preload="metadata"
        poster={poster ? asset(poster) : undefined}
        aria-label={title}
      >
        <source src={asset(src)} type={src.endsWith(".webm") ? "video/webm" : "video/mp4"} />
        Your browser does not support embedded video.
      </video>
    </div>
  );
}
