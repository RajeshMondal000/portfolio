// ============================================================================
// Types
// ============================================================================

import Button from "../ui/Button";

interface ProjectCardProps {
  title: string;

  description: string;

  technologies: string[];

  github: string;

  demo: string;
}

// ============================================================================
// Component
// ============================================================================

export default function ProjectCard({
  title,
  description,
  technologies,
  github,
  demo,
}: ProjectCardProps) {
  return (
    <article className="flex h-full flex-col rounded-2xl border border-[var(--border)] p-6">

      <h3 className="text-2xl font-semibold">
        {title}
      </h3>

      <p className="mt-4 flex-1 leading-7 text-[var(--muted)]">
        {description}
      </p>

      {/* Technologies */}

      <div className="mt-6 flex flex-wrap gap-2">

        {technologies.map((tech) => (
          <span
            key={tech}
            className="rounded-full border border-[var(--border)] px-3 py-1 text-sm"
          >
            {tech}
          </span>
        ))}

      </div>

      {/* Buttons */}

      <div className="mt-8 flex gap-4">

        <Button href={github}>
          GitHub
        </Button>

        <Button
          href={demo}
          variant="secondary"
        >
          Live Demo
        </Button>

      </div>

    </article>
  );
}