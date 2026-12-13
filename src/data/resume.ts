import type { Resume } from "../types";
import { resumeContent } from "../../shared/portfolioContent";
import { Projects } from "./projects";
import { certifications } from "./certifications";
import { skills } from "./skills";

export const resume: Resume = {
  ...resumeContent,
  stats: [
    { label: "Featured Projects", value: String(Projects.filter(({ featured }) => featured).length) },
    { label: "Projects", value: String(Projects.length) },
    { label: "Certifications", value: String(certifications.length) },
    { label: "Skills", value: String(skills.length) },
  ],
};
