import type { Certification } from "../../types";

import { Button } from "../../components/ui";

interface CertificationCardProps {
  certification: Certification;
}

export default function CertificationCard({
  certification,
}: CertificationCardProps) {
  return (
    <div className="overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)]">
      {/* Certificate Image */}

      <img
        src={certification.image}
        alt={certification.title}
        className="aspect-[4/3] w-full object-cover"
      />

      {/* Content */}

      <div className="space-y-4 p-6">
        <div>
          <h3 className="text-xl font-bold">
            {certification.title}
          </h3>

          <p className="mt-1 text-[var(--secondary)]">
            {certification.issuer}
          </p>

          <p className="text-sm text-[var(--muted)]">
            {certification.year}
          </p>
        </div>

        {certification.skills && (
          <div className="flex flex-wrap gap-2">
            {certification.skills.map((skill) => (
              <span
                key={skill}
                className="rounded-full bg-[var(--primary)]/10 px-3 py-1 text-xs"
              >
                {skill}
              </span>
            ))}
          </div>
        )}

        {certification.credentialUrl && (
          <Button href={certification.credentialUrl} newTab>
            View Certificate
          </Button>
        )}
      </div>
    </div>
  );
}
