# Noreddine EL BAZ · Engineering Portfolio

A recruiter-facing portfolio for backend, full-stack, and DevOps PFE internship opportunities. It highlights my projects at 1337 School, my work as HirePath’s Product Owner, and my public GitHub repositories.

[Live portfolio](https://elbaznoreddine.github.io/) · [GitHub profile](https://github.com/elbaznoreddine) · [LinkedIn](https://www.linkedin.com/in/noreddine-el-baz-189608362/)

## Stack

React, TypeScript, Vite, Tailwind CSS, Framer Motion, GitHub REST API, GitHub Actions, and GitHub Pages.

## Local development

Use Node.js 22.16 or later and npm.

```sh
npm install
npm run dev
npm test
npm run build
npm run preview
```

`npm run build` type-checks the application and writes the production site to `dist/`. `npm run preview` serves that output locally.

## Project structure

| Path | Purpose |
| --- | --- |
| `main.tsx`, `styles.css`, `index.html` | Portfolio, responsive styling, and page metadata |
| `profile.ts` | Profile, featured work, skills, education, and languages |
| `github.ts`, `use-repositories.ts` | GitHub pagination, filtering, request lifecycle, and caching |
| `github.test.mjs` | Regression tests for GitHub pagination, filtering, rate limits, and demo URLs |
| `portfolio.spec.mjs` | Mobile, CV, live GitHub data, and automatic refresh browser checks |
| `favicon.svg`, `social-card.png`, `Noreddine_EL_BAZ_PFE.pdf` | Favicon, share image, and downloadable CV |
| `.github/workflows/pages.yml` | GitHub Pages build and deploy workflow |

## GitHub synchronization

The browser reads the account’s public repositories from the GitHub REST API on load, every 60 seconds while visible, and when the tab becomes visible again. Use **Refresh** to check for changes immediately. Each refresh requests up to 100 repositories per page and follows pagination until complete. A successful response replaces the complete snapshot, including additions, edits, and removals. The portfolio uses the API’s language, topics, and homepage fields without extra per-repository requests. For a repository with GitHub Pages enabled and no homepage, it uses the default Pages URL.

The app stores the last successful snapshot for up to 24 hours for startup and outage recovery. It labels stale results after refresh failures and respects GitHub rate-limit reset and retry headers when available. Requests are unauthenticated, so many visitors sharing an IP address can hit a shared rate limit. No frontend credentials or manual redeployment are required for repository updates.

## Deployment

In **Settings → Pages**, set the publishing source to **GitHub Actions**. The deployment workflow runs on pushes to `main` and can also be started from the Actions tab. It installs dependencies, runs the GitHub integration tests, type-checks and builds the site, then publishes `dist/`.

The workflow tests the published site in Chromium. To run these checks locally, install Chromium with `npx playwright install chromium`, start `npm run preview`, then run `npm run test:browser`. Set `PORTFOLIO_URL` to test another deployment.

## Customization

Update `profile.ts` for portfolio content and `styles.css` for visual styling. Keep the CV filename or update its links and the asset copy configuration. If the GitHub account or hostname changes, update `github.ts`, the profile links, and the canonical and social URLs in `index.html`.

