/** MWK monogram: drawn as strokes so it looks the same everywhere, with no font needed. */
export default function MwkMark({ size = 44, title = "MWK", className = "" }) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 100 100" role="img" aria-label={title}>
      <rect width="100" height="100" rx="24" fill="#17181a" />
      <rect x="5" y="5" width="90" height="90" rx="20" fill="none" stroke="#d9bd8f" strokeOpacity=".35" strokeWidth="1.2" />
      <g fill="none" stroke="#d9bd8f" strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M15 64V36l11 17 11-17v28" />
        <path d="M41 36l6.5 28L54 44l6.5 20L67 36" />
        <path d="M72 36v28M86 36L73 51M78.5 46.5L86 64" />
      </g>
      <path d="M15 74h71" stroke="#d9bd8f" strokeOpacity=".5" strokeWidth="1.2" />
    </svg>
  );
}
