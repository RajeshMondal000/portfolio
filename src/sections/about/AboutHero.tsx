
import { about } from "../../data/about";

import {
  Container,
  SectionHeader,
} from "../../components/ui";

export default function AboutHero() {
  return (
    <section>
      <Container>
        <SectionHeader
          badge="ABOUT"
          title={about.title}
          description="A look at the creative interests that complement my engineering work."
        />

        <div className="mx-auto max-w-3xl">
          <p className="text-sm font-semibold tracking-[0.25em] text-[var(--secondary)] uppercase">
            Creative Exploration
          </p>

          <h3 className="mt-3 text-4xl leading-tight font-bold">
            Exploring Technology Through Design
          </h3>

          <div className="mt-6 space-y-4">
            {about.paragraphs.map((paragraph) => (
              <p
                key={paragraph}
                className="leading-8 text-[var(--muted)]"
              >
                {paragraph}
              </p>
            ))}
          </div>

          <div className="mt-8 grid gap-3 sm:grid-cols-3">
            {about.focusAreas.map((focus) => (
              <div
                key={focus}
                className="flex min-h-20 items-center justify-center rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 text-center"
              >
                <p className="text-sm font-medium text-[var(--foreground)]">
                  {focus}
                </p>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
