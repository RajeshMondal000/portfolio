// ============================================================================
// Imports
// ============================================================================

import Button from "../ui/Button";

import { profile } from "../../data/profile";
import { heroSkills } from "../../data/skills";

// ============================================================================
// Component
// ============================================================================

export default function HeroLeft() {
  return (
    <div className="space-y-8">

      {/* Greeting */}
      <div className="space-y-4">

        <p className="text-lg text-[var(--muted)]">
          {profile.hero.greeting}
        </p>

        <h1 className="text-5xl font-bold leading-tight lg:text-6xl">
          {profile.hero.name}
        </h1>

        <h2 className="text-3xl font-semibold text-[var(--secondary)]">
          {profile.hero.title}
        </h2>

        <p className="text-lg text-[var(--muted)]">
          {profile.hero.subtitle}
        </p>

      </div>

      {/* Description */}

      <p className="max-w-xl leading-8 text-[var(--muted)]">
        {profile.hero.description}
      </p>

      {/* Buttons */}

      <div className="flex flex-wrap gap-4">

        <Button to={profile.buttons.projects.link}>
          {profile.buttons.projects.text}
        </Button>

        <Button
          variant="secondary"
          href={profile.assets.resume}
        >
          {profile.buttons.resume.text}
        </Button>

      </div>

      {/* Tech Stack */}

      <div className="flex flex-wrap gap-3">

        {heroSkills.map((skill) => (
          <span
            key={skill.name}
            className="rounded-full border border-[var(--border)] px-4 py-2 text-sm"
          >
            {skill.name}
          </span>
        ))}

      </div>

    </div>
  );
}