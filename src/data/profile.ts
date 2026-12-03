import type { Profile } from "../types/profile";
import profileImage from "../assets/images/profile/profile.png";
import { profileContent } from "../../shared/portfolioContent";

export const profile: Profile = {
  ...profileContent,

  assets: {
    profileImage,
    resume: "/resume.pdf",
  },
};
