import Link from "next/link";
import { navigationLinks } from "@/data/content";

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-white/10 backdrop-blur bg-slate-950/70">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
        <Link href="/" className="flex items-center gap-2 text-white">
          <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-sky-500 via-cyan-500 to-blue-600 text-lg font-semibold tracking-tight">
            WD
          </span>
          <div className="flex flex-col leading-tight">
            <span className="text-sm uppercase text-white/60">Web Dev</span>
            <span className="text-lg font-semibold">Courses</span>
          </div>
        </Link>
        <nav className="hidden items-center gap-8 text-sm font-medium text-white/80 md:flex">
          {navigationLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="transition hover:text-white"
            >
              {link.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <a
            href="#courses"
            className="hidden rounded-full border border-white/20 px-5 py-2 text-sm font-semibold text-white/90 transition hover:border-white/40 hover:text-white sm:inline-flex"
          >
            Browse catalog
          </a>
          <a
            href="#cta"
            className="inline-flex rounded-full bg-gradient-to-r from-sky-500 to-blue-600 px-5 py-2 text-sm font-semibold text-white transition hover:opacity-90"
          >
            Join cohort
          </a>
        </div>
      </div>
    </header>
  );
}
