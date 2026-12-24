/** MWK monogram: navy badge, white M and K, gold W. Letters are vector paths, so no font is needed. */
const P = [["M", "translate(4.40 59) scale(0.03429)", "M66 0V-745H216L495 -375H425L696 -745H846V0H691V-574L753 -560L466 -190H446L169 -560L221 -574V0Z"], ["W", "translate(36.17 59) scale(0.03429)", "M206 0 11 -745H179L326 -121H281L436 -745H596L751 -121H706L853 -745H1021L826 0H646L490 -600H542L386 0Z"], ["K", "translate(72.05 59) scale(0.03429)", "M66 0V-745H221V-372L178 -387L476 -745H670L375 -389L384 -499L676 0H495L313 -315L221 -204V0Z"]];

export default function MwkMark({ size = 40, title = "MWK", className = "" }) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 100 100" role={title ? "img" : undefined} aria-label={title || undefined} aria-hidden={title ? undefined : true}>
      <rect width="100" height="100" rx="24" fill="#172036" />
      {P.map(([k, t, d]) => (
        <path key={k} transform={t} d={d} fill={k === "W" ? "#C79A5A" : "#ffffff"} />
      ))}
    </svg>
  );
}
