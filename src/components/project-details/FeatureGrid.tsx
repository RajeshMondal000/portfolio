import type { Project, ProjectCaseStudy } from "../../types";

export default function FeatureGrid({
  details,
  project,
}: {
  details?: ProjectCaseStudy;
  project: Project;
}) {
  const features =
    details?.features ??
    project.highlights.map((highlight, index) => ({
      title: `Project highlight ${index + 1}`,
      description: highlight,
    }));

  return (
    <section className="space-y-6">
      <div>
        <p className="text-xs font-semibold tracking-[0.2em] text-[var(--secondary)] uppercase">
          Capabilities
        </p>

        <h2 className="mt-2 text-2xl font-bold sm:text-3xl">Key features</h2>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {features.map((feature, index) => (
          <article
            key={feature.title}
            className="group rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 transition duration-300 hover:-translate-y-1 hover:border-[var(--secondary)]/40"
          >
            <span className="text-xs font-semibold tracking-widest text-[var(--secondary)]">
              {String(index + 1).padStart(2, "0")}
            </span>

            <h3 className="mt-3 font-semibold">{feature.title}</h3>

            <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
              {feature.description}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
