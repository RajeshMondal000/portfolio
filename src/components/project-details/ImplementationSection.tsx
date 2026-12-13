import type { ProjectCaseStudy } from "../../types";

export default function ImplementationSection({
  details,
}: {
  details: ProjectCaseStudy;
}) {
  return (
    <section className="space-y-6">
      <div>
        <p className="text-xs font-semibold tracking-[0.2em] text-[var(--secondary)] uppercase">
          Under the hood
        </p>

        <h2 className="mt-2 text-2xl font-bold sm:text-3xl">
          Technical implementation
        </h2>

        <p className="mt-3 max-w-3xl text-sm leading-7 text-[var(--muted)]">
          A closer look at the components, tools and engineering decisions
          behind the project.
        </p>
      </div>

      <div className="space-y-4">
        {details.implementation.map((block, index) => (
          <article
            key={block.title}
            className="grid gap-4 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 md:grid-cols-[220px_1fr] md:p-6"
          >
            <div>
              <span className="text-xs font-semibold tracking-widest text-[var(--secondary)]">
                {String(index + 1).padStart(2, "0")}
              </span>

              <h3 className="mt-2 text-lg font-semibold">{block.title}</h3>
            </div>

            <div>
              <p className="text-sm leading-7 text-[var(--muted)]">
                {block.description}
              </p>

              {block.bullets && (
                <ul className="mt-4 space-y-2 text-sm text-[var(--muted)]">
                  {block.bullets.map((item) => (
                    <li key={item} className="flex gap-3">
                      <span
                        className="font-bold text-[var(--secondary)]"
                        aria-hidden="true"
                      >
                        ›
                      </span>

                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
