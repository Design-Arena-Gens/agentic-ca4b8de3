import clsx from "clsx";
import { courses } from "@/data/content";

type Course = (typeof courses)[number];

export function CourseCard({ course }: { course: Course }) {
  return (
    <article className="flex flex-col justify-between rounded-3xl border border-slate-900/60 bg-slate-900/50 p-8 shadow-[0_40px_60px_-30px_rgba(15,23,42,0.45)] transition hover:translate-y-[-6px] hover:border-white/10 hover:bg-slate-900/60">
      <div>
        <div
          className={clsx(
            "inline-flex items-center rounded-full bg-gradient-to-r px-3 py-1 text-xs font-semibold uppercase tracking-wide text-white/90",
            course.color,
          )}
        >
          {course.level}
        </div>
        <h3 className="mt-6 text-2xl font-semibold tracking-tight text-white">
          {course.title}
        </h3>
        <p className="mt-4 text-sm leading-6 text-slate-300/80">
          {course.description}
        </p>
      </div>
      <div className="mt-8 space-y-4 text-sm text-slate-300/80">
        <div className="flex items-center justify-between rounded-2xl border border-white/5 bg-white/[0.02] px-4 py-3">
          <span className="text-slate-400/80">Duration</span>
          <span className="font-semibold text-white">{course.duration}</span>
        </div>
        <div className="flex items-center justify-between rounded-2xl border border-white/5 bg-white/[0.02] px-4 py-3">
          <span className="text-slate-400/80">Lessons</span>
          <span className="font-semibold text-white">{course.lessons}</span>
        </div>
        <div className="rounded-2xl border border-white/5 bg-white/[0.02] px-4 py-3">
          <span className="text-slate-400/80">You will master</span>
          <div className="mt-2 flex flex-wrap gap-2">
            {course.tools.map((tool) => (
              <span
                key={tool}
                className="inline-flex items-center rounded-full bg-white/5 px-3 py-1 text-xs font-medium text-white/80"
              >
                {tool}
              </span>
            ))}
          </div>
        </div>
        <div className="rounded-2xl border border-white/5 bg-white/[0.02] px-4 py-3">
          <span className="text-slate-400/80">Projects</span>
          <div className="mt-2 text-white/90">
            {course.projects} real-world builds &middot; {course.highlight}
          </div>
        </div>
        <a
          href="#cta"
          className="inline-flex w-full items-center justify-center rounded-full bg-slate-100 px-6 py-2 text-sm font-semibold text-slate-900 transition hover:bg-white"
        >
          Reserve a seat
        </a>
      </div>
    </article>
  );
}
