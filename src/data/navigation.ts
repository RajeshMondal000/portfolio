import { SECTION_IDS } from "../constants/sections";
import type { Navigation } from "../types/navigation";

/**
 * Primary navigation order. Projects scrolls to the Featured Projects section.
 */
export const navigation: Navigation[] = [
  { name: "Home", path: "/" },
  { name: "Projects", path: "/", section: SECTION_IDS.featuredProjects },
  { name: "About", path: "/", section: SECTION_IDS.about },
  { name: "Resume", path: "/", section: SECTION_IDS.resume },
  { name: "Contact", path: "/", section: SECTION_IDS.contact },
];
