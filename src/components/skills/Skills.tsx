// ============================================================================
// Imports
// ============================================================================

import Container from "../ui/Container";
import SkillCard from "./SkillCard";

import { skills } from "../../data/skills";

// ============================================================================
// Component
// ============================================================================

export default function Skills() {
  return (
    <section className="py-24">

      <Container>

        {/* Heading */}

        <div className="mb-14 text-center">

          <p className="text-sm font-semibold uppercase tracking-widest text-[var(--secondary)]">
            Skills
          </p>

          <h2 className="mt-2 text-4xl font-bold">
            Technologies I Work With
          </h2>

          <p className="mt-4 text-[var(--muted)]">
            Tools and technologies I frequently use to build modern AI and web
            applications.
          </p>

        </div>

        {/* Skills Grid */}

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-5">

          {skills.map((skill) => (
            <SkillCard
              key={skill.name}
              name={skill.name}
              level={skill.level}
              icon={skill.icon}
            />
          ))}

        </div>

      </Container>

    </section>
  );
}