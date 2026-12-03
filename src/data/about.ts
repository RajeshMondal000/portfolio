import type { About } from "../types/about";
import aboutImage from "../assets/images/about/about.png";
import { aboutContent } from "../../shared/portfolioContent";

export const about: About = {
  ...aboutContent,
  image: aboutImage,
};
