import {
  SiPython,
  SiPytorch,
  SiFastapi,
  SiReact,
  SiDocker,
  SiOpencv,
  SiLangchain,
  SiHuggingface,
  SiNodedotjs,
  SiExpress,
  SiMongodb,
  SiSupabase,
  SiGit,
  SiJavascript,
  SiBlender,
} from "react-icons/si";

import type { IconType } from "react-icons";
import type { Skill } from "../types/skill";

import { skillsContent } from "../../shared/portfolioContent";

const skillIcons: Record<string, IconType> = {
  Python: SiPython,
  PyTorch: SiPytorch,
  FastAPI: SiFastapi,
  React: SiReact,
  Docker: SiDocker,
  OpenCV: SiOpencv,
  LangChain: SiLangchain,
  "Hugging Face": SiHuggingface,
  "Node.js": SiNodedotjs,
  "Express.js": SiExpress,
  MongoDB: SiMongodb,
  Supabase: SiSupabase,
  Git: SiGit,
  JavaScript: SiJavascript,
  Blender: SiBlender,
};

export const skills: Skill[] = skillsContent.map((skill) => {
  const icon = skillIcons[skill.name];

  if (!icon) {
    throw new Error(`Missing React icon mapping for skill: ${skill.name}`);
  }

  return {
    ...skill,
    icon,
  };
});

/**
 * Preserve the existing hero skill filtering behaviour.
 */
export const heroSkills = skills.filter((skill) =>
  ["AI/ML", "Computer Vision", "LLMs & RAG", "Research", "Backend Engineering"].includes(
    skill.name,
  ),
);
