/**
 * ============================================================================
 * Hero Skills
 * ----------------------------------------------------------------------------
 * These are the technologies displayed in the Hero section.
 *
 * Later we'll create a detailed skills object for the Skills page.
 * ============================================================================
 */

import {
  SiPython,
  SiReact,
  SiFastapi,
  SiDocker,
  SiOpencv,
  SiPytorch,
} from "react-icons/si";

export const heroSkills = [
  "Python",
  "React",
  "FastAPI",
  "Docker",
  "Computer Vision",
  "Deep Learning",
];

import type { Skill } from "../types/skill";

export const skills: Skill[] = [
  {
    name: "Python",
    level: "Advanced",
    icon: SiPython,
  },

  {
    name: "React",
    level: "Intermediate",
    icon: SiReact,
  },

  {
    name: "FastAPI",
    level: "Intermediate",
    icon: SiFastapi,
  },

  {
    name: "Docker",
    level: "Intermediate",
    icon: SiDocker,
  },

  {
    name: "OpenCV",
    level: "Advanced",
    icon: SiOpencv,
  },

  {
    name: "PyTorch",
    level: "Intermediate",
    icon: SiPytorch,
  },
];