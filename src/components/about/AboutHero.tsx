import { about } from "../../data/about";
import { profile } from "../../data/profile";

import { Button, Container, SectionHeader } from "../../components/ui";

export default function AboutHero() {
  return (
    <section>
      <Container>
        <SectionHeader
          badge="ABOUT"
          title={about.title}
          description="Get to know more about me, my journey, and my passion for Artificial Intelligence and modern software development."
        />

        <div className="grid items-center gap-12 lg:grid-cols-2">
          {/* Profile Image */}
          <div className="flex justify-center">
            <img
              src={profile.assets.profileImage}
              alt={profile.hero.name}
              className="aspect-square w-72 rounded-3xl border border-[var(--border)] object-cover shadow-xl"
            />
          </div>

          {/* Content */}
          <div>
            <h3 className="text-4xl font-bold">
              {profile.hero.greeting}{" "}
              <span className="text-[var(--primary)]">
                {profile.hero.name}
              </span>
            </h3>

            <p className="mt-3 text-xl font-medium text-[var(--secondary)]">
              {profile.hero.title}
            </p>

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

            <div className="mt-8">
              <Button href={profile.buttons.resume.link}>
                {profile.buttons.resume.text}
              </Button>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="mt-20 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {profile.stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 text-center"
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
      </Container>
    </section>
  );
}