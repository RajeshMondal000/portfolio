import type { Profile } from "../types/profile";
import profileImage from "../assets/images/profile/profile.webp";
import { profileContent } from "../../shared/portfolioContent";

export const profile: Profile = {
  ...profileContent,

  assets: {
    profileImage,
    resume: "/resume.pdf",
  },
};
