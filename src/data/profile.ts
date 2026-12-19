import type { Profile } from "../types/profile";
import { profileContent } from "../../shared/portfolioContent";

export const profile: Profile = {
  ...profileContent,

  assets: {
    resume: "/resume.pdf",
  },
};
