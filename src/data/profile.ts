/**
 * ============================================================================
 * Portfolio Data
 * ----------------------------------------------------------------------------
 * PURPOSE
 * This file acts as the single source of truth for your portfolio.
 *
 * Any personal information that appears on the website should come from here.
 *
 * BENEFITS
 * • Easy to update
 * • No duplicated information
 * • Components stay clean
 * ============================================================================
 */
import type { Profile } from "../types/profile";
import profileImage from "../assets/images/profile/profile.png";
export const profile: Profile = {
  hero: {
    greeting: "Hi, I'm",
    name: "Rajesh Mondal",
    title: "AI/ML Engineer",
    subtitle: "Generative AI • Full Stack Developer",

    description:
      "I build intelligent applications spanning computer vision, deep learning, LLM-powered systems, and scalable backend infrastructure. Currently researching spatio-temporal graph dynamics at IIT Patna's PLANR Lab.",
  },

  buttons: {
    projects: {
      text: "View Projects",
      link: "/projects",
    },

    resume: {
      text: "Download Resume",
      link: "/resume.pdf",
    },
  },

  contact: {
    email: "rajeshmondal10102004@gmail.com",
    location: "Kolkata, India",
  },

  assets: {
    profileImage: profileImage,
    resume: "/resume.pdf",
  },

  stats: [
    {
        label: "Projects",
        value: "10+",
    },

    {
        label: "Hackathons",
        value: "5+",
    },

    {
        label: "Certifications",
        value: "3",
    },
  ]
};