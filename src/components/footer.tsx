import { footerLinks, navigationLinks } from "@/data/content";
import Link from "next/link";

export function Footer() {
  return (
    <footer className="bg-slate-950/95 py-16 text-white">
      <div className="mx-auto flex max-w-6xl flex-col gap-16 px-6 lg:flex-row lg:justify-between">
        <div className="max-w-sm">
          <Link href="/" className="inline-flex items-center gap-2 text-white">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-sky-500 via-cyan-500 to-blue-600 text-lg font-semibold tracking-tight">
              WD
            </span>
            <div className="flex flex-col leading-tight">
              <span className="text-sm uppercase text-white/60">
                Web Dev
              </span>
              <span className="text-lg font-semibold">Courses</span>
            </div>
          </Link>
          <p className="mt-6 text-sm leading-6 text-white/60">
            Purposeful web development education for builders, career switchers,
            and teams who want to deliver better software together.
          </p>
          <div className="mt-6 inline-flex items-center gap-3 text-xs uppercase tracking-[0.3em] text-white/40">
            {navigationLinks.map((link) => (
              <a key={link.href} href={link.href} className="transition hover:text-white/70">
                {link.label}
              </a>
            ))}
          </div>
        </div>
        <div className="grid flex-1 gap-12 sm:grid-cols-3">
          {footerLinks.map((section) => (
            <div key={section.title}>
              <div className="text-sm font-semibold uppercase tracking-[0.28em] text-white/70">
                {section.title}
              </div>
              <ul className="mt-4 space-y-3 text-sm text-white/60">
                {section.links.map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      className="transition hover:text-white"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
      <div className="mx-auto mt-16 flex max-w-6xl flex-col gap-4 px-6 text-xs uppercase tracking-[0.3em] text-white/40 sm:flex-row sm:items-center sm:justify-between">
        <p>© {new Date().getFullYear()} Web Dev Courses Collective. All rights reserved.</p>
        <div className="flex gap-6">
          <a href="#" className="transition hover:text-white/70">
            Privacy
          </a>
          <a href="#" className="transition hover:text-white/70">
            Terms
          </a>
          <a href="#" className="transition hover:text-white/70">
            Accessibility
          </a>
        </div>
      </div>
    </footer>
  );
}
