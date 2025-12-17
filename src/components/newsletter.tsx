export function Newsletter() {
  return (
    <section className="bg-slate-900 py-24 sm:py-32">
      <div className="mx-auto flex max-w-5xl flex-col gap-10 rounded-3xl border border-white/10 bg-white/[0.04] px-8 py-16 text-center text-white sm:px-16">
        <div>
          <span className="text-sm font-semibold uppercase tracking-[0.28em] text-sky-300/80">
            Stay in the loop
          </span>
          <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
            Weekly dispatch with strategies, templates, and jobs.
          </h2>
          <p className="mt-4 text-sm leading-6 text-slate-200/80">
            Join 18,000+ developers receiving curated lessons, teardown videos,
            and upcoming community events to sharpen their craft.
          </p>
        </div>
        <form className="mx-auto flex w-full max-w-xl flex-col gap-3 sm:flex-row">
          <label htmlFor="email" className="sr-only">
            Email address
          </label>
          <input
            id="email"
            type="email"
            required
            placeholder="you@productstudio.com"
            className="h-12 flex-1 rounded-full border border-white/20 bg-white/10 px-5 text-sm text-white placeholder:text-white/50 focus:border-white/60 focus:outline-none focus:ring-2 focus:ring-sky-400"
          />
          <button
            type="submit"
            className="h-12 rounded-full bg-white px-6 text-sm font-semibold text-slate-900 transition hover:opacity-95"
          >
            Subscribe
          </button>
        </form>
        <p className="text-xs uppercase tracking-[0.3em] text-white/40">
          Zero spam · Unsubscribe anytime
        </p>
      </div>
    </section>
  );
}
