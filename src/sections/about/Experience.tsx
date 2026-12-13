import { experience } from "../../data/experience";

import { Container, SectionHeader } from "../../components/ui";

export default function Experience() {
  return (
    <div>
      <Container>
        <SectionHeader
          badge="EXPERIENCE"
          title="Learning Through Projects"
          description="Hands-on experience gained through personal projects, research work, open-source contributions, and continuous learning."
        />

        <div className="space-y-12">
          {experience.map((item) => (
            <div
              key={`${item.role}-${item.company}`}
              className="relative border-l-4 border-[var(--primary)] pl-8"
            >
              {/* Timeline Dot */}
              <div className="absolute top-2 -left-[11px] h-5 w-5 rounded-full bg-[var(--primary)]"></div>

              <div className="flex flex-col gap-2 md:flex-row md:items-start md:justify-between">
                <div>
                  <h3 className="text-2xl font-bold">{item.role}</h3>

                  <p className="mt-2 text-lg text-[var(--secondary)]">
                    {item.company}
                  </p>
                </div>

                <span className="rounded-full bg-[var(--surface)] px-4 py-2 text-sm font-medium">
                  {item.duration}
                </span>
              </div>

              <ul className="mt-6 list-disc space-y-3 pl-5 text-[var(--muted)]">
                {item.description.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Container>
    </div>
  );
}
