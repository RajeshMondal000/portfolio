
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

        <div className="grid items-center gap-12 lg:grid-cols-[0.95fr_1.05fr]">

          {/* Profile Image */}

          <div className="relative flex justify-center">
            <div className="absolute inset-6 -z-10 rounded-[2rem] bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.08),transparent_70%)] blur-2xl" />

            <img
              src={about.image}
              alt="Rajesh Mondal"
              className="aspect-[5/4] w-full max-w-md rounded-[2rem] border border-[var(--border)] object-cover shadow-2xl"
            />

            <div className="absolute bottom-1 left-1/2 w-[87%] -translate-x-1/2 rounded-2xl border border-[var(--border)] bg-[var(--background)]/50 px-6 py-3 shadow-lg backdrop-blur">
              <p className="text-xs font-semibold tracking-[0.25em] text-[var(--secondary)] uppercase">
                Creative Focus
              </p>

              <p className="mt-2 text-sm leading-6 text-[var(--muted)]">
                3D design and interactive digital environments.
              </p>
            </div>
          </div>

          {/* Creative Interests */}

          <div>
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

        </div>
      </Container>
    </section>
  );
}
