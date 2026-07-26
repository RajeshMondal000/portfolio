import { resume } from "../../data/resume";
import { socialLinks } from "../../data/social";

import {
  Button,
  Container,
  SectionHeader,
} from "../../components/ui";

export default function ResumeHero() {
  const linkedInUrl = socialLinks.find(({ name }) => name === "LinkedIn")?.url;

  return (
    <section>
      <Container>
        <SectionHeader
          badge="RESUME"
          title={resume.title}
          description={resume.subtitle}
        />

        <div className="grid items-center gap-12 lg:grid-cols-2">
          {/* Left */}

          <div>
            <h2 className="text-4xl font-bold">
              Summary & Core Highlights
            </h2>

            <div className="mt-8 space-y-5">
              {resume.summary.map((paragraph: string) => (
                <p
                  key={paragraph}
                  className="leading-8 text-[var(--muted)]"
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="mt-10 flex flex-wrap gap-4">
              <Button href={resume.pdf}>
                Download Resume
              </Button>

              <Button
                href={linkedInUrl}
                variant="secondary"
              >
                LinkedIn
              </Button>
            </div>
          </div>

          {/* Right */}

          <div className="grid grid-cols-2 gap-6">
            {resume.stats.map((stat: (typeof resume.stats)[number]) => (
              <div
                key={stat.label}
                className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-8 text-center"
              >
                <h3 className="text-4xl font-bold text-[var(--primary)]">
                  {stat.value}
                </h3>

                <p className="mt-2 text-sm uppercase tracking-wide text-[var(--muted)]">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
