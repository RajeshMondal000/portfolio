import { useEffect, useState } from "react";
import { SECTION_IDS, type SectionId } from "../constants/sections";

function sectionFromHash(hash: string): SectionId | null {
  switch (hash.replace(/^#/, "").toLowerCase()) {
    case SECTION_IDS.about:
      return SECTION_IDS.about;
    case SECTION_IDS.resume:
      return SECTION_IDS.resume;
    case SECTION_IDS.contact:
      return SECTION_IDS.contact;
    default:
      return null;
  }
}

/**
 * Reads the active full-screen scene on Home. The navigator publishes the
 * current navbar section as a small custom event after each completed warp.
 */
export function useActiveSection(enabled: boolean): SectionId | null {
  const [active, setActive] = useState<SectionId | null>(() =>
    enabled ? sectionFromHash(window.location.hash) : null,
  );

  useEffect(() => {
    if (!enabled) {
      setActive(null);
      return;
    }

    setActive(sectionFromHash(window.location.hash));

    const handleSceneActive = (event: Event) => {
      const detail = (event as CustomEvent<{ sectionId: SectionId | null }>).detail;
      setActive(detail?.sectionId ?? null);
    };

    window.addEventListener("cosmic-scene-active", handleSceneActive);
    return () => window.removeEventListener("cosmic-scene-active", handleSceneActive);
  }, [enabled]);

  return enabled ? active : null;
}
