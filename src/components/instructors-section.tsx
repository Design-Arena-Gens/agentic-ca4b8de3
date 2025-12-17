import { instructors } from "@/data/content";

function Avatar({ name }: { name: string }) {
  const initials = name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
  return (
    <div className="relative flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-sky-500 via-cyan-500 to-blue-600 text-lg font-semibold text-white shadow-lg shadow-sky-500/30">
      {initials}
      <span className="absolute inset-0 rounded-full border border-white/30" />
    </div>
  );
}

export function InstructorsSection() {
  return (
    <section
      id="instructors"
      className="bg-gradient-to-b from-slate-900 to-slate-950 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <span className="text-sm font-semibold uppercase tracking-[0.28em] text-sky-300/70">
              Mentors
            </span>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              Lead practitioners who ship at scale and teach with empathy.
            </h2>
          </div>
          <p className="max-w-lg text-base text-slate-300/80">
            Sessions combine architecture reviews, pairing, and office hours so
            you learn how experienced teams de-risk delivery in the real world.
          </p>
        </div>
        <div className="mt-16 grid gap-8 md:grid-cols-3">
          {instructors.map((instructor) => (
            <div
              key={instructor.name}
              className="flex h-full flex-col rounded-3xl border border-white/10 bg-white/[0.03] p-8"
            >
              <Avatar name={instructor.name} />
              <div className="mt-6 text-lg font-semibold text-white">
                {instructor.name}
              </div>
              <div className="text-sm font-medium text-sky-200/90">
                {instructor.title}
              </div>
              <p className="mt-4 text-sm leading-6 text-slate-300/80">
                {instructor.bio}
              </p>
              <div className="mt-6 flex flex-wrap gap-2">
                {instructor.expertise.map((item) => (
                  <span
                    key={item}
                    className="inline-flex items-center rounded-full bg-sky-500/10 px-3 py-1 text-xs font-medium text-sky-100"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
