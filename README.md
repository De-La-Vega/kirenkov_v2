# kirenkov.me

Personal website and portfolio — a minimalistic single-page application built with **React + TypeScript**, focused on speed, accessibility, and personalization.

---

## ✨ Highlights

- Responsive SPA with light/dark theme
- Articles as static pages with RSS, sitemap and structured data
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
- `articles/<slug>.md`: articles, see below.
- `publications/*.json`, `tags.json`, `profile.json`: interviews and texts on other sites, tags referred to by id, job titles.

#### Articles

An article is a Markdown file with its properties on top (`articleSchema` in `src/content/schema.ts`). The build turns
it into a static page `/articles/<slug>/` with its own meta tags and adds it to the list `/articles/`, the home page
(the latest six), `rss.xml` and `sitemap.xml`. The code is in `vite/articles.ts` and `src/articles`, the frame of the pages
in `article.html`.

- `slug` is the address and the file name. Do not change it after publishing.
- `lang` is `en` or `ru`. An article has one language and is shown to everyone, the menu and the footer
  around it follow the visitor. A translation is a separate file with
  `translationOf: <slug of the original>`, then visitors see the version in their language.
- `cover` goes to `src/media/articles`, 1200 × 675. The picture for link previews is cut out of it.
- Without `published: true` the article stays off the site, but the file is still visible in this public repository.

Pictures and clips go to `src/media` as a single file and are referred to as `/media/…`, for pictures 1200px
wide is enough. The build cuts the smaller versions. `npm test` checks the files against
`src/content/schema.ts` and reports missing translations, tags and media.
