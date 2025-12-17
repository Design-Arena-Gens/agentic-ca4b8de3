import { testimonials } from "@/data/content";

export function TestimonialsSection() {
  return (
    <section
      id="testimonials"
      className="bg-slate-950 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-semibold uppercase tracking-[0.28em] text-sky-300/70">
            Success stories
          </span>
          <h2 className="mt-4 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            Teams and builders trust us to deliver outcomes, not just lessons.
          </h2>
        </div>
        <div className="mt-16 grid gap-8 md:grid-cols-3">
          {testimonials.map((testimonial) => (
            <figure
              key={testimonial.name}
              className="flex h-full flex-col rounded-3xl border border-white/10 bg-white/[0.02] p-8"
            >
              <blockquote className="flex-1 text-sm leading-6 text-slate-200/80">
                “{testimonial.quote}”
              </blockquote>
              <figcaption className="mt-6 text-sm font-semibold text-white">
                {testimonial.name}
                <div className="mt-1 text-xs font-medium uppercase tracking-[0.2em] text-white/40">
                  {testimonial.role}
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
