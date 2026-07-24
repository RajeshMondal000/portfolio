import { education } from "../../data/education";

import { Container, SectionHeader } from "../../components/ui";

export default function Education() {
  return (
    <section>
      <Container>
        <SectionHeader
          badge="EDUCATION"
          title="Academic Journey"
          description="My academic background and the knowledge that forms the foundation of my development journey."
        />

        {education.map((item) => (
          <div
            key={item.degree}
            className="relative border-l-4 border-[var(--primary)] pl-8"
          >
            {/* Timeline Dot */}
            <div className="absolute -left-[11px] top-2 h-5 w-5 rounded-full bg-[var(--primary)]"></div>

            <div className="flex flex-col gap-2 md:flex-row md:items-start md:justify-between">
              <div>
                <h3 className="text-2xl font-bold">
                  {item.degree}
                </h3>

                <p className="mt-2 text-lg text-[var(--secondary)]">
                  {item.institute}
                </p>

                <p className="text-[var(--muted)]">
                  {item.location}
                </p>
              </div>

              <span className="rounded-full bg-[var(--surface)] px-4 py-2 text-sm font-medium">
                {item.duration}
              </span>
            </div>

            <ul className="mt-6 list-disc space-y-3 pl-5 text-[var(--muted)]">
              {item.description.map((point) => (
                <li key={point}>
                  {point}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </Container>
    </section>
  );
}