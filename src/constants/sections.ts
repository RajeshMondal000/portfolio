/** Stable scene/anchor identifiers used by the homepage navigator and navbar. */
export const SECTION_IDS = {
  featuredProjects: "featured-projects",
  about: "about",
  resume: "resume",
  skills: "skills",
  contact: "contact",
} as const;

export type SectionId = (typeof SECTION_IDS)[keyof typeof SECTION_IDS];
