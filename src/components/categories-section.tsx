import { categories } from "@/data/content";

export function CategoriesSection() {
  return (
    <section className="bg-slate-900 py-24 sm:py-32" id="paths">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-semibold uppercase tracking-[0.28em] text-sky-300/70">
            Learning tracks
          </span>
          <h2 className="mt-4 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            Choose a lane, master the craft, cross-train as you grow.
          </h2>
          <p className="mt-4 text-base text-slate-300/80">
            Every track includes guided sprints, peer feedback loops, and
            real-world deliverables reviewed by mentors from leading product
            teams.
          </p>
        </div>
        <div className="mt-16 grid gap-8 md:grid-cols-2">
          {categories.map((category) => (
            <div
              key={category.name}
              className="group relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-b from-white/[0.05] to-white/[0.02] p-8 transition hover:border-sky-500/60"
            >
              <div className="absolute -right-20 top-1/2 h-48 w-48 -translate-y-1/2 rounded-full bg-sky-500/10 blur-3xl transition-opacity group-hover:opacity-80" />
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-white/10 text-2xl">
                {category.icon}
              </div>
              <h3 className="mt-6 text-xl font-semibold text-white">
                {category.name}
              </h3>
              <p className="mt-3 text-sm leading-6 text-slate-300/80">
                {category.description}
              </p>
              <a
                href="#courses"
                className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-sky-300 transition hover:text-white"
              >
                Browse curriculum →
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
