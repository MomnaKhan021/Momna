import Link from "next/link";
import { site } from "@/data/site";
import Logo from "./Logo";

export default function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-6 py-10 text-sm text-mute md:flex-row md:items-center md:justify-between">
        <div className="flex flex-col gap-3">
          <Logo />
          <p>
            © {new Date().getFullYear()} {site.name}. All rights reserved.
          </p>
        </div>
        <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-2">
          {site.nav.map((n) => (
            <Link key={n.href} href={n.href} className="transition hover:text-bone">
              {n.label}
            </Link>
          ))}
        </nav>
      </div>
    </footer>
  );
}
