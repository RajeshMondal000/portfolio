import type { SectionId } from "../constants/sections";

export interface Navigation {
  name: string;
  path: string;
  section?: SectionId;
}
