import { faqs } from "@/data/content";

export function FAQSection() {
  return (
    <section
      id="faq"
      className="bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-5xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-semibold uppercase tracking-[0.28em] text-sky-300/70">
            FAQs
          </span>
          <h2 className="mt-4 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            Everything you need to know before you enroll.
          </h2>
        </div>
        <div className="mt-16 space-y-6">
          {faqs.map((faq) => (
            <div
              key={faq.question}
              className="rounded-3xl border border-white/10 bg-white/[0.03] p-8 transition hover:border-sky-500/40"
            >
              <h3 className="text-lg font-semibold text-white">
                {faq.question}
              </h3>
              <p className="mt-4 text-sm leading-6 text-slate-300/80">
                {faq.answer}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
