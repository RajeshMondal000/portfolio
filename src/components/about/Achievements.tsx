import { achievements } from "../../data/achievements";

import { Container, SectionHeader } from "../../components/ui";

import { Trophy } from "lucide-react";

export default function Achievements() {
  return (
    <section>
      <Container>
        <SectionHeader
          badge="ACHIEVEMENTS"
          title="Highlights"
          description="Competitions, hackathons, and milestones achieved throughout my learning journey."
        />

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {achievements.map((achievement) => (
            <div
              key={achievement.title}
              className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6"
            >
              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-[var(--primary)]/10">
                <Trophy
                  className="text-[var(--primary)]"
                  size={28}
                />
              </div>

              {achievement.year && (
                <p className="text-sm text-[var(--secondary)]">
                  {achievement.year}
                </p>
              )}

              <h3 className="mt-2 text-xl font-bold">
                {achievement.title}
              </h3>

              <p className="mt-3 leading-7 text-[var(--muted)]">
                {achievement.description}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
