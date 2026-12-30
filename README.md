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

### Adding a timeline item

1. Add the item to `src/data/timeline.ts`. Use `to: 'now'` for an ongoing period.
2. Add its texts to `timeline.list` in `src/locales/{en,ru}/translation.json` under the same id.
3. For a photo, set `hasImage: true` and put its four `.webp` versions into `src/assets/timeline-photos`.
