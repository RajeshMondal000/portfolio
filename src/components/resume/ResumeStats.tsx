import { resume } from "../../data/resume";

import {
  Container,
  SectionHeader,
} from "../../components/ui";

export default function ResumeStats() {
  return (
    <section>
      <Container>
        <SectionHeader
          badge="SUMMARY"
          title="Quick Overview"
          description="A snapshot of my academic and technical journey."
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {resume.stats.map((stat: (typeof resume.stats)[number]) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-8 text-center transition hover:-translate-y-1"
            >
              <h3 className="text-4xl font-bold text-[var(--primary)]">
                {stat.value}
              </h3>

              <p className="mt-3 text-sm uppercase tracking-wide text-[var(--muted)]">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}