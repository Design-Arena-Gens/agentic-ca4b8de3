import { courses } from "@/data/content";
import { CourseCard } from "./course-card";

export function CoursesSection() {
  return (
    <section
      id="courses"
      className="bg-gradient-to-b from-slate-950 via-slate-950 to-slate-900 py-24 sm:py-32"
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-12 px-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <span className="text-sm font-semibold uppercase tracking-[0.3em] text-sky-300/70">
              Curriculum
            </span>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              Progressive courses built around real delivery pipelines.
            </h2>
            <p className="mt-4 text-base text-slate-300/80">
              Each course is cohort-ready with async lessons, live build weeks,
              and curated templates that mirror production scenarios you can add
              to your portfolio.
            </p>
          </div>
          <a
            href="#cta"
            className="inline-flex items-center justify-center rounded-full border border-white/10 px-6 py-2 text-sm font-semibold text-white/80 transition hover:border-white/30 hover:text-white"
          >
            Download syllabus
          </a>
        </div>
        <div className="grid gap-8 md:grid-cols-2">
          {courses.map((course) => (
            <CourseCard key={course.slug} course={course} />
          ))}
        </div>
      </div>
    </section>
  );
}
