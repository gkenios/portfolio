# Georgios Gkenios — Personal Portfolio

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Deployment](https://github.com/gkenios/portfolio/actions/workflows/deployment.yml/badge.svg)](https://github.com/gkenios/portfolio/actions/workflows/deployment.yml)

---

**Webpage:** [gkenios.com](https://gkenios.com)

---

## Tech Stack

| Layer      | Technology                 |
| ---------- | -------------------------- |
| Language   | TypeScript 6               |
| Framework  | React 19                   |
| Build tool | Vite 8                     |
| Styling    | Tailwind CSS v4            |
| Animations | Framer Motion              |
| Icons      | Lucide React               |
| Linting    | ESLint + typescript-eslint |
| Formatting | Prettier                   |

## Customising Content

All site content lives in `src/data/`. No component code needs to change for typical updates:

- **Personal info, site URL, bio, CV link** → `src/data/me.ts`
- **Section titles & descriptions** → `src/data/sections.ts`
- **Skills** → `src/data/skills.ts`
- **Work experience** → `src/data/experience.ts`
- **Education** → `src/data/education.ts`
- **Hobbies** → `src/data/hobbies.ts`

Skill and pipeline icons are loaded from CDN URLs (Devicon and Simple Icons). `robots.txt` and `sitemap.xml` are generated automatically from `SITE_URL` at build time.

## Attributions

- The Introduction section, excluding the pipeline graph, along with the transparent header bar is inspired by [Achyut Katiyar](https://github.com/Achyut21/achyut-portfolio)
