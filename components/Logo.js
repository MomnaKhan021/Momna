import Link from "next/link";
import { asset, site } from "@/data/site";

/** Personal-brand logo: round portrait with a teal ring + full name. */
export function LogoMark({ size = 40, className = "" }) {
  return (
    <img
      src={asset("/images/momna-portrait.webp")}
      alt=""
      width={size}
      height={size}
      decoding="async"
      className={`rounded-full border-2 border-accent object-cover ${className}`}
      style={{ width: size, height: size }}
    />
  );
}

export default function Logo() {
  return (
    <Link href="/" className="flex items-center gap-3" aria-label={`${site.name}, home`}>
      <LogoMark size={40} />
      <span className="leading-tight">
        <span className="font-display block text-lg tracking-tight">{site.name}</span>
        <span className="hidden text-[0.7rem] uppercase tracking-[0.18em] text-accent sm:block">Shopify · Next.js · WordPress</span>
      </span>
    </Link>
  );
}
