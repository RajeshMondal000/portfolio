<img width="1545" height="792" alt="image" src="https://github.com/user-attachments/assets/748cb0cd-5ce7-4062-8dfa-64ecfb079727" /># MY Portfolio
https://portfolio-5mj.pages.dev/
A responsive portfolio built with React, TypeScript, Vite, and Tailwind CSS.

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

## Updating content

Portfolio content lives in `src/data`. Update the profile, projects, experience, skills, and contact files there; components render that data automatically.

## Pulling projects from GitHub

Project cards can be populated automatically from GitHub. Set `VITE_GITHUB_USERNAME` in a local `.env` file and the app will pull your public repositories, then render them as cards. You can optionally set `VITE_GITHUB_PROJECT_TOPIC` to narrow the list to repos with a matching GitHub topic.

To change a project thumbnail, edit `src/data/github-project-images.ts` and map the repository name to the image URL you want to use.

## Deployment

Run `npm run build` and deploy the generated `dist` directory to a static host such as Vercel, Netlify, or Cloudflare Pages. Configure the host to serve `index.html` for unknown routes so client-side routes continue to work.

## Cloudflare Pages and Gemini chatbot

The chatbot is served by the Pages Function at `/api/chat`. It calls Gemini from Cloudflare's server runtime, so the API key is never sent to the browser.

1. Create a Gemini API key in Google AI Studio.
2. Copy `.dev.vars.example` to `.dev.vars` and add the key for local development. Never commit this file.
3. Run `npm run pages:dev` to test the production build and Pages Function locally.
4. Create a Cloudflare Pages project from this repository. Use `npm run build` as the build command and `dist` as the output directory.
5. In **Workers & Pages → your project → Settings → Variables and Secrets**, add an encrypted `GEMINI_API_KEY` secret for both Preview and Production. Optionally set `GEMINI_MODEL`; it defaults to `gemini-3.6-flash`.
6. Deploy through the Git integration or run `npm run pages:deploy` after authenticating Wrangler.

The function accepts same-origin `POST /api/chat` requests only, limits questions to 1,000 characters, and answers only from the curated facts in `functions/api/_knowledge.ts`. Update that file whenever portfolio facts change.
