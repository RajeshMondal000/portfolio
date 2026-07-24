/**
 * ============================================================================
 * Navigation Items
 * ----------------------------------------------------------------------------
 * The Navbar reads this file to build the navigation menu.
 *
 * To add a new page:
 * 1. Create the page.
 * 2. Add a new object below.
 * ============================================================================
 */
import type { Navigation } from "../types/navigation";
export const navigation: Navigation[] = [
  {
    name: "Home",
    path: "/",
  },

  {
    name: "About",
    path: "/about",
  },

  {
    name: "Projects",
    path: "/projects",
  },

  {
    name: "Resume",
    path: "/resume",
  },

  {
    name: "Contact",
    path: "/contact",
  },
];