// ============================================================================
// Imports
// ============================================================================

import Button from "../ui/Button";
import Container from "../ui/Container";

import { about } from "../../data/about";

// ============================================================================
// Component
// ============================================================================

export default function AboutPreview() {
  return (
    <section className="py-24">
      <Container>

        <div className="mx-auto max-w-4xl space-y-8 text-center">

          {/* Section Title */}
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-[var(--secondary)]">
              About
            </p>

            <h2 className="mt-2 text-4xl font-bold">
              {about.title}
            </h2>
          </div>

          {/* Description */}

          <div className="space-y-6 text-lg leading-8 text-[var(--muted)]">

            {about.description.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}

          </div>

          {/* Button */}

          <Button to={about.button.link}>
            {about.button.text}
          </Button>

        </div>

      </Container>
    </section>
  );
}