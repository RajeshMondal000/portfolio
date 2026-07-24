import type { Resume } from "../types";

export const resume: Resume = {
  title: "Resume",

  subtitle:
    "A summary of my education, technical expertise, certifications, achievements, and project experience.",

  pdf: "/resume.pdf",

  summary: [
    "Third-year Computer Science student specializing in Artificial Intelligence, Machine Learning, and Full Stack Development.",
    "Experienced in building AI-powered applications using Computer Vision, Retrieval-Augmented Generation (RAG), and modern backend technologies.",
    "Passionate about developing scalable software solutions and creating intuitive user experiences with modern web technologies.",
  ],

  stats: [
    {
      label: "Projects",
      value: "10+",
    },
    {
      label: "Certifications",
      value: "3",
    },
    {
      label: "Hackathons",
      value: "3",
    },
    {
      label: "Tech Stack",
      value: "20+",
    },
  ],
};