/**
 * ============================================================================
 * Social Media Links
 * ----------------------------------------------------------------------------
 * Update your GitHub or LinkedIn here.
 * ============================================================================
 */

import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
} from "react-icons/fa";

import type { Social } from "../types/social";

export const socialLinks: Social[] = [
  {
    name: "GitHub",
    icon: FaGithub,
    url: "https://github.com/RajeshMondal000",
  },

  {
    name: "LinkedIn",
    icon: FaLinkedin,
    url: "https://www.linkedin.com/in/rajesh-mondal000/",
  },

  {
    name: "Email",
    icon: FaEnvelope,
    url: "mailto:rajeshmondal10102004@gmail.com",
  },
];