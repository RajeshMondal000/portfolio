import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
} from "react-icons/fa";

import type { Social } from "../types/social";
import { socialLinksContent } from "../../shared/portfolioContent";

const socialIcons = {
  GitHub: FaGithub,
  LinkedIn: FaLinkedin,
  Email: FaEnvelope,
};

export const socialLinks: Social[] = socialLinksContent.map((social) => ({
  ...social,
  icon: socialIcons[social.name as keyof typeof socialIcons],
}));
