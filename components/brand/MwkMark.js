/** MWK monogram from the brand guidelines: M flips into W, the gold arm makes the K.
 * tone "dark" = emerald letters (on white or off-white), "light" = white letters (on emerald). */
const W = 195.0;
const H = 61.32;
const INK = ["M0.00 61.32L0.00 0.00L14.72 0.00L30.66 23.30L46.60 0.00L61.32 0.00L61.32 61.32L46.60 61.32L46.60 25.75L30.66 47.83L14.72 25.75L14.72 61.32L0.00 61.32", "M131.23 0.00L131.23 61.32L116.51 61.32L100.57 38.02L84.62 61.32L69.91 61.32L69.91 0.00L84.62 0.00L84.62 35.57L100.57 13.49L116.51 35.57L116.51 0.00L131.23 0.00", "M139.81 0.00H154.53V61.32H139.81Z"];
const GOLD = "M152.08 30.66L175.38 0.00L195.00 0.00L171.70 30.66L195.00 61.32L175.38 61.32L152.08 30.66";

export default function MwkMark({ width = 72, tone = "dark", title = "MWK", className = "" }) {
  const ink = tone === "light" ? "#ffffff" : "#0E3B2E";
  return (
    <svg className={className} width={width} height={(width * H) / W} viewBox={`0 0 ${W} ${H}`} role={title ? "img" : undefined} aria-label={title || undefined} aria-hidden={title ? undefined : true}>
      {INK.map((d, i) => <path key={i} d={d} fill={ink} />)}
      <path d={GOLD} fill="#C29A4B" />
    </svg>
  );
}
