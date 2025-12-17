import { stats } from "@/data/content";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-slate-950" id="top">
      <div className="absolute inset-x-0 -top-24 -z-10 flex justify-center">
        <div className="h-[420px] w-[420px] rounded-full bg-sky-500/30 blur-3xl" />
      </div>
      <div className="mx-auto flex max-w-6xl flex-col gap-12 px-6 py-24 sm:py-32 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-4 py-1 text-xs font-semibold uppercase tracking-[0.28em] text-sky-200">
            Learn the future of the web
          </span>
          <h1 className="mt-6 text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:text-6xl">
            Build production-grade web apps with confidence.
          </h1>
          <p className="mt-6 text-lg text-slate-200/80">
            Cohort-based curriculum, industry mentors, and real-world projects
            designed to accelerate your journey from fundamentals to shipping
            scalable experiences on the modern web.
          </p>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <a
              href="#courses"
              className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-sky-500 to-blue-600 px-7 py-3 text-sm font-semibold text-white shadow-lg shadow-sky-500/20 transition hover:opacity-90"
            >
              Explore courses
            </a>
            <a
              href="#paths"
              className="inline-flex items-center justify-center rounded-full border border-white/20 px-7 py-3 text-sm font-semibold text-white/80 transition hover:border-white/40 hover:text-white"
            >
              View learning paths
            </a>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-3">
            {stats.map((stat) => (
              <div
                key={stat.heading}
                className="rounded-2xl border border-white/10 bg-white/[0.02] p-5"
              >
                <div className="text-2xl font-semibold text-white">
                  {stat.heading}
                </div>
                <div className="mt-2 text-sm text-white/60">
                  {stat.subheading}
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="relative flex-1 rounded-3xl border border-white/10 bg-white/[0.03] p-8 text-white">
          <div className="absolute -top-8 right-12 inline-flex items-center gap-2 rounded-full bg-sky-500/20 px-4 py-1 text-xs font-semibold text-sky-100/80 shadow-lg shadow-sky-500/30">
            Next.js · React · TypeScript
          </div>
          <h2 className="text-lg font-semibold tracking-tight text-white">
            What you will build
          </h2>
          <p className="mt-4 text-sm text-white/70">
            Design systems, authentication flows, observability dashboards, and
            edge-powered automation pipelines. Every milestone is backed by a
            deployable project that lives in your portfolio.
          </p>
          <div className="mt-8 grid gap-4 text-sm text-white/80">
            <div className="rounded-xl border border-white/10 bg-white/[0.04] p-4">
              <p className="font-medium text-white">Interactive client portal</p>
              <p className="mt-2 text-white/60">
                Craft dynamic dashboards with real-time collaboration hooks,
                server actions, and optimistic UI patterns.
              </p>
            </div>
            <div className="rounded-xl border border-white/10 bg-white/[0.04] p-4">
              <p className="font-medium text-white">Data-backed API platform</p>
              <p className="mt-2 text-white/60">
                Model relational data, expose secure endpoints, automate
                documentation, and plug observability into the stack.
              </p>
            </div>
            <div className="rounded-xl border border-white/10 bg-white/[0.04] p-4">
              <p className="font-medium text-white">AI-enabled workflows</p>
              <p className="mt-2 text-white/60">
                Blend LLM-powered agents into your product roadmap using
                serverless functions and background jobs.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
