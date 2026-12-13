import type { ProjectCaseStudy } from "../../types";

export default function OutcomesSection({
  details,
}: {
  details: ProjectCaseStudy;
}) {
  return (
    <section className="space-y-6">
      <div>
        <p className="text-xs font-semibold tracking-[0.2em] text-[var(--secondary)] uppercase">
          Results
        </p>

        <h2 className="mt-2 text-2xl font-bold sm:text-3xl">
          Project outcomes
        </h2>
      </div>

      <div className="grid gap-3 md:grid-cols-2">
        {details.outcomes.map((outcome, index) => (
          <div
            key={outcome}
            className="flex items-start gap-3 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4"
          >
            <span className="mt-0.5 text-[var(--secondary)]">
              {String(index + 1).padStart(2, "0")}
            </span>

            <p className="text-sm leading-7 text-[var(--muted)]">{outcome}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
