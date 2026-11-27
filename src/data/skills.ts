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

import type { Skill } from "../types/skill";

/**
 * Full technical skill inventory organized by category.
 */
export const skills: Skill[] = [
  // AI & Machine Learning
  {
    name: "Python",
   // level: "Advanced",
    category: "AI / Machine Learning",
    icon: SiPython,
  },
  {
    name: "PyTorch",
   // level: "Intermediate",
    category: "AI / Machine Learning",
    icon: SiPytorch,
  },
  {
    name: "OpenCV",
   // level: "Advanced",
    category: "AI / Machine Learning",
    icon: SiOpencv,
  },
  {
    name: "LangChain",
   // level: "Intermediate",
    category: "AI / Machine Learning",
    icon: SiLangchain,
  },
  {
    name: "Hugging Face",
   // level: "Intermediate",
    category: "AI / Machine Learning",
    icon: SiHuggingface,
  },

  // Backend & Web Engineering
  {
    name: "FastAPI",
   // level: "Intermediate",
    category: "Backend & Web",
    icon: SiFastapi,
  },
  {
    name: "Node.js",
   // level: "Intermediate",
    category: "Backend & Web",
    icon: SiNodedotjs,
  },
  {
    name: "Express.js",
   // level: "Intermediate",
    category: "Backend & Web",
    icon: SiExpress,
  },
  {
    name: "React",
   // level: "Intermediate",
    category: "Backend & Web",
    icon: SiReact,
  },
  {
    name: "JavaScript",
   // level: "Intermediate",
    category: "Backend & Web",
    icon: SiJavascript,
  },

  // Databases & Cloud
  {
    name: "MongoDB",
   // level: "Intermediate",
    category: "Databases & Tools",
    icon: SiMongodb,
  },
  {
    name: "Supabase",
   // level: "Intermediate",
    category: "Databases & Tools",
    icon: SiSupabase,
  },

  // DevOps & Tools
  {
    name: "Docker",
   // level: "Intermediate",
    category: "Databases & Tools",
    icon: SiDocker,
  },
  {
    name: "Git",
   // level: "Advanced",
    category: "Databases & Tools",
    icon: SiGit,
  },
  {
    name: "Blender",
    //level: "Intermediate",
    category: "Creative Tech & 3D",
    icon: SiBlender,
  },

];

/**
 * Key technical skills displayed in the Hero section badges.
 * Filtered directly from the main `skills` array to prevent duplicate data maintenance.
 */
export const heroSkills = skills.filter((skill) =>
  ["AI/ML", "Computer Vision", "LLMs & RAG", "Research", "Backend Engineering"].includes(
    skill.name
  )
);