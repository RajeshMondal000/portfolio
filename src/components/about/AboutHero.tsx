import { about } from "../../data/about";

import { Container, SectionHeader } from "../../components/ui";

export default function AboutHero() {
  return (
    <section>
      <Container>
        <SectionHeader
          badge="ABOUT"
          title={about.title}
          description="Get to know more about me, my journey, and my passion for Artificial Intelligence and modern software development."
        />

        <div className="grid items-center gap-12 lg:grid-cols-[0.95fr_1.05fr]">
          <div className="relative flex justify-center">
            <div className="absolute inset-6 -z-10 rounded-[2rem] bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.08),transparent_70%)] blur-2xl" />

            <img
              src={about.image}
              alt="Rajesh Mondal"
              className="aspect-[5/4] w-full max-w-md rounded-[2rem] border border-[var(--border)] object-cover shadow-2xl"
            />

            <div className="absolute bottom-1 left-1/2 w-[87%] -translate-x-1/2 rounded-2xl border border-[var(--border)] bg-[var(--background)]/50 px-10 py-2 shadow-lg backdrop-blur">
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[var(--secondary)]">
                Current focus
              </p>
              <p className="mt-2 text-sm leading-6 text-[var(--muted)]">
                Building AI-powered tools and cleaner product experiences.
              </p>
            </div>
          </div>

          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-[var(--secondary)]">
              What I bring
            </p>

            <h3 className="mt-3 text-4xl font-bold leading-tight">
              Turning AI ideas into usable products
            </h3>
            <div className="mt-8 space-y-5">
              {about.paragraphs.map((paragraph) => (
                <p
                  key={paragraph}
                  className="leading-8 text-[var(--muted)]"
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="mt-10 grid gap-4 sm:grid-cols-3">
              {about.focusAreas.map((focus) => (
                <div
                  key={focus}
                  className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5"
                >
                  <p className="text-sm leading-6 text-[var(--muted)]">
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