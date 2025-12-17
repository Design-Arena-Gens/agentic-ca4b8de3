export function CTASection() {
  return (
    <section
      id="cta"
      className="bg-slate-950 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-4xl rounded-[3rem] border border-sky-500/40 bg-gradient-to-r from-sky-500 via-cyan-500 to-blue-600 p-1">
        <div className="rounded-[2.8rem] bg-slate-950 px-10 py-16 text-center text-white sm:px-16">
          <span className="text-sm font-semibold uppercase tracking-[0.3em] text-sky-100/90">
            Cohort enrollment
          </span>
          <h2 className="mt-6 text-3xl font-semibold tracking-tight sm:text-4xl">
            Level up with guided mentorship and community support.
          </h2>
          <p className="mt-4 text-base text-sky-100/80">
            Reserve your spot for the upcoming cohort and access the curriculum,
            async prep work, and onboarding kit immediately.
          </p>
          <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
            <a
              href="https://cal.com"
              className="inline-flex items-center justify-center rounded-full bg-white px-8 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-slate-900/30 transition hover:opacity-95"
            >
              Book a discovery call
            </a>
            <a
              href="#courses"
              className="inline-flex items-center justify-center rounded-full border border-white/40 px-8 py-3 text-sm font-semibold text-white transition hover:border-white hover:bg-white/10"
            >
              Access sample module
            </a>
          </div>
          <p className="mt-8 text-xs uppercase tracking-[0.4em] text-white/50">
            Next cohort launches July 29 · Limited seats available
          </p>
        </div>
      </div>
    </section>
  );
}
