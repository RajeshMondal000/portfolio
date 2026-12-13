# MY Portfolio
## Live Link-> <https://rajesh-mondal.pages.dev>
> A responsive portfolio built with React, TypeScript, Vite, and Tailwind CSS.

## Getting started

```bash
npm install
npm run dev
```

## Available scripts

- `npm run dev` — start the local development server.
- `npm run build` — type-check and create a production build.
- `npm run lint` — run ESLint.
- `npm run test` — run the test suite.

## Project structure

```
shared/                 All text content and the project catalogue (also used by the chatbot)
src/pages/              Home, Projects, ProjectDetails, NotFound
src/sections/           One folder per home page section
src/components/         Reusable pieces (navbar, cards, chatbot, layout, UI)
src/data/               Attaches images and icons to the shared content
src/data/project-details/  One case study per project
src/constants/sections.ts  Section ids used by the navbar
```

## Common changes

- **Edit text:** `shared/portfolioContent.ts` (the About preview copy is in `src/sections/about-preview`).
- **Update the resume:** replace `public/resume.pdf`.
- **Add a project:** add it to `shared/projectCatalog.ts`, map its image in `src/data/projects.ts`, and add a case study in `src/data/project-details/`.
- **Add a section:** create it in `src/sections/`, wrap it in `<Section>`, and list it in `src/pages/Home.tsx`. For a navbar link, add its id to `src/constants/sections.ts` (in page order) and an entry in `src/data/navigation.ts`.
- **Add animations:** `src/components/layout/Section.tsx` wraps every section below the About preview, so shared reveal effects belong there. `framer-motion` is already installed.

## Deployment

Run `npm run build` and deploy the generated `dist` directory to a static host such as Vercel, Netlify, or Cloudflare Pages. Configure the host to serve `index.html` for unknown routes so client-side routes continue to work.

## Cloudflare Pages and Gemini chatbot

The chatbot is served by the Pages Function at `/api/chat`. It calls Gemini from Cloudflare's server runtime, so the API key is never sent to the browser.

1. Create a Gemini API key in Google AI Studio.
2. Create a `.dev.vars` file (see `.env.example`) and add the key for local development. Never commit this file.
3. Run `npm run pages:dev` to test the production build and Pages Function locally.
4. Create a Cloudflare Pages project from this repository. Use `npm run build` as the build command and `dist` as the output directory.
5. In **Workers & Pages → your project → Settings → Variables and Secrets**, add an encrypted `GEMINI_API_KEY` secret for both Preview and Production. Optionally set `GEMINI_MODEL`; it defaults to `gemini-3.1-flash-lite-preview`.
6. Deploy through the Git integration or run `npm run pages:deploy` after authenticating Wrangler.

The function accepts `POST /api/chat` requests, limits questions to 1,000 characters, and answers only from the curated facts in `shared/`. Update those files whenever portfolio facts change.
