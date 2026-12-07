import Link from "next/link";

/** Sticky glass action bar for phones: the two main conversions are always one tap away. */
export default function MobileCta() {
  return (
    <nav aria-label="Quick actions" className="glass fixed inset-x-0 bottom-0 z-40 flex gap-2 border-t border-line px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 md:hidden">
      <Link href="/#audit" className="btn btn-primary flex-1 !px-3 !py-3 text-sm">
        Free audit
      </Link>
      <Link href="/#book" className="btn btn-ghost flex-1 !px-3 !py-3 text-sm">
        Book a call
      </Link>
    </nav>
  );
}
