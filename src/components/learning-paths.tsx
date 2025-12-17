import { learningPaths } from "@/data/content";

export function LearningPaths() {
  return (
    <section className="bg-slate-950 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <span className="text-sm font-semibold uppercase tracking-[0.28em] text-sky-300/70">
              Guided outcomes
            </span>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              Structured learning paths designed around where you want to land.
            </h2>
          </div>
          <p className="max-w-lg text-base text-slate-300/80">
            Each path blends asynchronous lessons, live workshops, community
            build weeks, and capstone projects to keep you shipping with
            feedback at every checkpoint.
          </p>
        </div>
        <div className="mt-16 grid gap-8 md:grid-cols-3">
          {learningPaths.map((path) => (
            <div
              key={path.title}
              className="flex h-full flex-col rounded-3xl border border-white/10 bg-white/[0.03] p-8"
            >
              <span className="inline-flex w-fit items-center rounded-full bg-sky-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-sky-200">
                {path.badge}
              </span>
              <h3 className="mt-6 text-xl font-semibold text-white">
                {path.title}
              </h3>
              <p className="mt-4 text-sm leading-6 text-slate-300/80">
                {path.description}
              </p>
              <ul className="mt-6 space-y-3 text-sm text-slate-200/80">
                {path.milestones.map((item) => (
                  <li
                    key={item}
                    className="inline-flex items-start gap-2 rounded-xl border border-white/5 bg-white/[0.02] p-3"
                  >
                    <span className="mt-1 inline-flex h-2.5 w-2.5 flex-shrink-0 rounded-full bg-sky-400" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <a
                href="#cta"
                className="mt-8 inline-flex items-center text-sm font-semibold text-sky-300 transition hover:text-white"
              >
                Join path →
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
