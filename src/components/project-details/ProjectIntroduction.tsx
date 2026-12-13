import type { ProjectCaseStudy } from "../../types";

export default function ProjectIntroduction({
  details,
}: {
  details: ProjectCaseStudy;
}) {
  return (
    <section className="grid gap-5 md:grid-cols-2">
      <article className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6">
        <p className="text-xs font-semibold tracking-[0.2em] text-[var(--secondary)] uppercase">
          The problem
        </p>

        <p className="mt-4 leading-8 text-[var(--muted)]">{details.problem}</p>
      </article>

      <article className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6">
        <p className="text-xs font-semibold tracking-[0.2em] text-[var(--secondary)] uppercase">
          The solution
        </p>

        <p className="mt-4 leading-8 text-[var(--muted)]">{details.solution}</p>
      </article>
    </section>
  );
}
