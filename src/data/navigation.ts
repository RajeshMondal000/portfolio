import { SECTION_IDS } from "../constants/sections";
import type { Navigation } from "../types/navigation";

/**
 * Primary navigation order. Projects opens the full project listing.
 */
export const navigation: Navigation[] = [
  { name: "Home", path: "/" },
  { name: "Projects", path: "/projects" },
  { name: "About", path: "/", section: SECTION_IDS.about },
  { name: "Resume", path: "/", section: SECTION_IDS.resume },
  { name: "Contact", path: "/", section: SECTION_IDS.contact },
];
