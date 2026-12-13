import { Container, SectionHeader } from "../../components/ui";
import { journey } from "../../data/journey";

export default function Journey() {
  return (
    <div>
      <Container>
        <SectionHeader
          badge="JOURNEY"
          title="My Journey"
          description="A timeline of key milestones, AI projects, and engineering achievements."
        />

        <div className="relative mx-auto max-w-3xl border-l-2 border-[var(--border)] pl-6 sm:pl-8">
          {journey.map((item, index) => {
            const isLatest = index === journey.length - 1;

            return (
              <div key={item.year} className="relative mb-12 last:mb-0">
                {/* Timeline Node Dot */}
                <div
                  className={`absolute top-1 -left-[31px] h-5 w-5 rounded-full border-4 border-[var(--background)] sm:-left-[39px] sm:h-6 sm:w-6 ${
                    isLatest
                      ? "bg-[var(--secondary)] ring-4 ring-[var(--secondary)]/20"
                      : "bg-[var(--primary)]"
                  }`}
                />

                {/* Header Row: Year & Highlight Badge */}
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-sm font-semibold tracking-wider text-[var(--secondary)] uppercase">
                    {item.year}
                  </span>

                  {"highlight" in item && item.highlight && (
                    <span className="rounded-full border border-[var(--secondary)]/30 bg-[var(--secondary)]/10 px-2.5 py-0.5 text-xs font-medium text-[var(--secondary)]">
                      {item.highlight}
                    </span>
                  )}
                </div>

                {/* Milestone Title */}
                <h3 className="mt-1 text-xl font-bold text-[var(--foreground)] sm:text-2xl">
                  {item.title}
                </h3>

                {/* Milestone Description */}
                <p className="mt-2 leading-relaxed text-[var(--muted)]">
                  {item.description}
                </p>

                {/* Tech Tags / Badges */}
                {"tags" in item &&
                  Array.isArray(item.tags) &&
                  item.tags.length > 0 && (
                    <div className="mt-3 flex flex-wrap gap-2">
                      {item.tags.map((tag: string) => (
                        <span
                          key={tag}
                          className="rounded-md border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1 text-xs font-medium text-[var(--foreground)]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
              </div>
            );
          })}
        </div>
      </Container>
    </div>
  );
}
