import Link from "next/link";

/** Brand mark: a bold "M" built from two peaks, with a spark. Pure SVG, scales crisply at any size. */
export function LogoMark({ size = 36, className = "" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" role="img" aria-label="Momna logo" className={className}>
      <rect width="64" height="64" rx="16" fill="#0e1424" />
      <rect x="1" y="1" width="62" height="62" rx="15" fill="none" stroke="#2dd4bf" strokeOpacity="0.35" strokeWidth="2" />
      <path d="M15 47V20l17 17 17-17v27" fill="none" stroke="#2dd4bf" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="49" cy="14.5" r="4.5" fill="#a78bfa" />
    </svg>
  );
}

export default function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2.5" aria-label="Momna Waryam Khan, home">
      <LogoMark size={34} />
      <span className="font-display text-xl leading-none tracking-tight">
        Momna<span className="text-accent">.</span>
      </span>
    </Link>
  );
}
