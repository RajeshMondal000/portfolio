import { SECTION_IDS } from "../constants/sections";
import type { Navigation } from "../types/navigation";

/**
 * Navbar links. A link with a `section` scrolls to that part of the home
 * page; a link without one opens its own route.
 */
export const navigation: Navigation[] = [
  { name: "Home", path: "/" },
  { name: "About", path: "/", section: SECTION_IDS.about },
  { name: "Projects", path: "/projects" },
  { name: "Resume", path: "/", section: SECTION_IDS.resume },
  { name: "Contact", path: "/", section: SECTION_IDS.contact },
];
