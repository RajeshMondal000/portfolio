import type { IconType } from "react-icons";

export interface Skill {
  name: string;
 /// level?: "Beginner" | "Intermediate" | "Advanced";
  icon: IconType;
  category: string;
}