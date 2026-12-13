import type { ProjectCaseStudy } from "../../types";

export const movieHunt: ProjectCaseStudy = {
  intro:
    "A full-stack movie and anime discovery platform that brings media discovery, personal libraries, reviews, AI recommendations and social interactions into a single application. It combines a React frontend with a Hono API running on Cloudflare Workers and persistent application data stored in Cloudflare D1.",

  problem:
    "Movie and anime discovery, personal watchlists and social recommendations are often spread across different platforms. Users need a unified place to discover titles, organize what they watch, track their opinions and exchange recommendations with friends.",

  solution:
    "I developed Movie Hunt as a full-stack, serverless application integrating TMDB for movies and Kitsu for anime. Users can explore both catalogues, maintain separate personal libraries, rate and review titles, receive Gemini-assisted recommendations and interact with other approved members through social features.",

  features: [
    {
      title: "Movie and anime catalogues",
      description:
        "Provides separate discovery experiences for movies through TMDB and anime through Kitsu.",
    },
    {
      title: "Search and discovery",
      description:
        "Allows users to browse trending and popular titles, search catalogues, apply genre filters and view detailed title information.",
    },
    {
      title: "Personal watchlists",
      description:
        "Maintains separate movie and anime libraries with Want to Watch, Watching, Watched and Dropped states.",
    },
    {
      title: "Ratings and reviews",
      description:
        "Allows users to save personal ratings and written reviews for movies and anime.",
    },
    {
      title: "AI-powered recommendations",
      description:
        "Combines prompt-aware and profile-aware candidate ranking with Gemini-assisted explanations and a local recommendation fallback.",
    },
    {
      title: "Friends and community",
      description:
        "Allows approved members to discover other users, manage friend requests and share recommendations.",
    },
    {
      title: "Google authentication",
      description:
        "Uses Better Auth with Google OAuth, administrator approval and account lifecycle controls.",
    },
    {
      title: "Serverless deployment",
      description:
        "Serves frontend assets and API routes through Cloudflare Workers with D1 as the persistent database.",
    },
  ],

  implementation: [
    {
      title: "React frontend",
      description:
        "Developed a single-page application for discovering titles, managing personal libraries and accessing social functionality.",

      bullets: [
        "React 19 and TypeScript",
        "Vite and Tailwind CSS v4",
        "React Router for navigation",
        "TanStack Query for server-state management and caching",
        "Responsive user interface with Framer Motion",
      ],
    },
    {
      title: "Backend API",
      description:
        "Built a server-side API with Hono and deployed it on Cloudflare Workers. Frontend assets and API endpoints are served through the same deployment.",

      bullets: [
        "Hono API framework",
        "Cloudflare Workers runtime",
        "REST API endpoints",
        "Server-side integration with external catalogue APIs",
      ],
    },
    {
      title: "Database and authentication",
      description:
        "Implemented persistent application storage using Cloudflare D1 and Drizzle ORM, with Better Auth handling authentication.",

      bullets: [
        "Cloudflare D1 database",
        "Drizzle ORM and database migrations",
        "Better Auth integration",
        "Google OAuth authentication",
        "Administrator approval for membership",
      ],
    },
    {
      title: "Hybrid AI recommendation system",
      description:
        "Developed a recommendation flow combining user prompts and personal profile information with candidate ranking and Gemini-generated explanations.",

      bullets: [
        "Prompt-aware recommendation",
        "Profile-aware candidate ranking",
        "Google Gemini API integration",
        "Local algorithm fallback when Gemini is unavailable",
      ],
    },
    {
      title: "Rate limiting and performance",
      description:
        "Implemented tier-based usage controls to protect application resources and external services, alongside caching and background preloading.",

      bullets: [
        "Cloudflare rate-limiting bindings",
        "D1-backed daily usage counters",
        "Separate quotas for catalogue, search, social and AI operations",
        "Client-side catalogue caching",
        "Background account cleanup using a Cron Trigger",
      ],
    },
  ],

  outcomes: [
    "Combined movie and anime discovery in one application.",
    "Implemented personal watchlists, ratings and reviews.",
    "Integrated AI-assisted recommendations with a local fallback.",
    "Added authentication, member approval and social functionality.",
    "Deployed the frontend and backend through a serverless Cloudflare architecture.",
  ],
};
