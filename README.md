# kirenkov.me

Personal website and portfolio — a minimalistic single-page application built with **React + TypeScript**, focused on speed, accessibility, and personalization.

---

## ✨ Highlights

- Responsive SPA with light/dark theme
- Multilingual support (EN/RU) via `i18next`
- Theme and language persisted in `localStorage`
- Custom animated career timeline component
- Optimized images for performance (Lighthouse 95+)
- No over-engineering — clean and maintainable architecture

---

## 🧩 Tech Stack

- **Frontend:** React 19, TypeScript, Tailwind CSS 4  
- **Internationalization:** i18next, react-i18next  
- **UI/UX:** typed.js, PhotoSwipe Gallery, FontAwesome  
- **Tooling:** Vite, Biome, Vitest, Playwright  
- **Deployment:** GitHub Pages

---

## 🛠 Development

| Command | What it does |
| --- | --- |
| `npm run dev` | Dev server on http://localhost:3000 |
| `npm run lint` / `npm run format` | Check / fix code style with Biome |
| `npm test` | Unit tests |
| `npm run build` | Type check and production build |
| `npm run test:e2e` | Browser tests against the production build |
| `npm run test:visual` | Compare the production build with local screenshots |
| `npm run deploy` | Publish to GitHub Pages |

Screenshots are not stored in git: run `npm run build && npm run test:visual:update` before
changing styles, then build again and run `npm run test:visual`.

### Editing the content

Use the admin panel at https://app.pagescms.org (sign in with GitHub), it is described in `.pages.yml`.
Keep that file and `src/content/schema.ts` in step. Every change of `main` is published after the checks pass. The files can also be edited by hand:

All texts, dates and links live in `src/content`, both languages side by side:
`{ "en": "Work", "ru": "Работа" }`. Interface labels stay in `src/locales`.

- `timeline/*.json`, one file per entry: `from` and `to` are years. Use `"ongoing": true` instead of `to` for a current period
  and `to` equal to `from` for a single event.
- `skills.json`, `portfolio.json`: areas of expertise. Texts support `**bold**`, `[links](https://…)` and
  blank lines between paragraphs.
- `projects/*.json`: portfolio projects, `area` puts them into a tab of the portfolio, `order` sorts them.
- `views-and-ideas/*.json`, `tags.json`, `profile.json`: external links, tags referred to by id, job titles.

Pictures and clips go to `src/media` as a single file and are referred to as `/media/…`, for pictures 1200px
wide is enough. The build cuts the smaller versions. `npm test` checks the files against
`src/content/schema.ts` and reports missing translations, tags and media.
