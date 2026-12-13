import type { ProjectCaseStudy } from "../../types";

export const portfolioWebsite: ProjectCaseStudy = {
  intro:
    "A personal portfolio platform built with React, TypeScript and Vite to present my AI, machine learning, software engineering projects and development experience. The application uses a component-driven structure, curated project data and Cloudflare Pages Functions for server-side functionality.",

  problem:
    "A technical portfolio should do more than list project names and technology badges. It should provide a structured way to explore engineering work, understand implementation decisions and find the source code or deployed applications.",

  solution:
    "I built a responsive, data-driven portfolio with dedicated sections for projects, skills, experience, education, resume and contact information. The portfolio also includes a Gemini-powered chatbot served through a Cloudflare Pages Function, allowing visitors to ask questions about the information maintained in the portfolio knowledge base.",

  features: [
    {
      title: "Responsive portfolio",
      description:
        "Provides a responsive interface for viewing professional information, projects and contact details across different screen sizes.",
    },
    {
      title: "Curated project catalogue",
      description:
        "Uses structured project data to control project ordering, descriptions, featured status, technology tags and external links.",
    },
    {
      title: "Project case studies",
      description:
        "Provides individual project routes for explaining project goals, features, implementation and outcomes.",
    },
    {
      title: "Professional profile",
      description:
        "Organizes education, internship experience, skills and resume into scrollable sections of one home page.",
    },
    {
      title: "AI portfolio assistant",
      description:
        "Integrates a Gemini-powered chatbot that answers questions using the curated portfolio knowledge base.",
    },
    {
      title: "Server-side AI integration",
      description:
        "Uses Cloudflare Pages Functions to call Gemini without exposing the API key in browser-side code.",
    },
    {
      title: "Contact form",
      description:
        "Provides a contact form through Web3Forms for receiving messages from visitors.",
    },
  ],

  implementation: [
    {
      title: "Frontend architecture",
      description:
        "Developed the website using React and TypeScript with Vite as the build tool and Tailwind CSS for styling.",

      bullets: [
        "React and TypeScript",
        "Vite development and build pipeline",
        "Tailwind CSS",
        "Reusable UI components",
        "React Router navigation",
      ],
    },
    {
      title: "Data-driven content",
      description:
        "Separated portfolio content from presentation components so personal information, projects and technical skills can be maintained in dedicated data modules.",

      bullets: [
        "Structured project catalogue",
        "Separate profile and experience data",
        "Reusable skills and journey data",
        "Typed project and content interfaces",
      ],
    },
    {
      title: "AI chatbot",
      description:
        "Created a portfolio assistant that uses Gemini to answer questions about approved portfolio information.",

      bullets: [
        "Gemini API integration",
        "Cloudflare Pages Function backend",
        "Server-side API key configuration",
        "Curated portfolio knowledge base",
        "Request validation and response handling",
      ],
    },
    {
      title: "Deployment and infrastructure",
      description:
        "Configured the application for deployment through Cloudflare Pages, including server-side Pages Functions for the chatbot.",

      bullets: [
        "Cloudflare Pages hosting",
        "Cloudflare Pages Functions",
        "Environment variables and encrypted secrets",
        "Git-based deployment workflow",
      ],
    },
    {
      title: "Quality and maintainability",
      description:
        "Added project-level validation and development tooling to support maintainable portfolio updates.",

      bullets: [
        "TypeScript type checking",
        "ESLint",
        "Vitest",
        "Prettier",
        "Reusable component architecture",
      ],
    },
  ],

  outcomes: [
    "Created a centralized platform for presenting my engineering work and professional profile.",
    "Implemented reusable project detail pages and structured project metadata.",
    "Integrated a portfolio-specific AI assistant through a server-side function.",
    "Deployed the application using Cloudflare Pages.",
  ],
};
