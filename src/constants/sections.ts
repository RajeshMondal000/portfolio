/** DOM ids of the home page sections that the navbar and links can point to. */
export const SECTION_IDS = {
  about: "about",
  resume: "resume",
  contact: "contact",
} as const;

export type SectionId = (typeof SECTION_IDS)[keyof typeof SECTION_IDS];
