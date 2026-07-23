// ============================================================================
// Imports
// ============================================================================

import { profile } from "../../data/profile";

// ============================================================================
// Component
// ============================================================================

export default function HeroRight() {
  return (
    <div className="flex justify-center lg:justify-end">

      <div className="flex h-96 w-96 items-center justify-center overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--surface)]">

        {/* Replace this with your actual image later */}

        <img
          src={profile.assets.profileImage}
          alt={profile.hero.name}
          className="h-full w-full object-cover"
        />

      </div>

    </div>
  );
}