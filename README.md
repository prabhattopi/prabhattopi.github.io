# Prabhat Ranjan Singh — Interactive Storytelling Portfolio

Live at **[https://prabhattopi.github.io](https://prabhattopi.github.io)**

Redesigned with **React 19.3 + Vite 8.4 + Tailwind CSS v4 + Framer Motion 15 (`LazyMotion`) + Lenis** — ultra-fast bundle, buttery 60fps GPU animations, mobile-first bottom capsule dock, and daily auto-syncing **GitHub + LeetCode** metrics.

## Features
- **Storytelling Journey:** Orbital Hero → Metrics & Pillars Bento → Work Experience (3 companies with progression timeline) → Academics → Tech Arsenal → Auto-Synced Project Vault → Live Proof Arena → Free Direct Contact Studio.
- **Auto-Sync Engine (`scripts/sync-github.mjs`):** Pulls fresh repositories from GitHub REST API and live solved/streak/rank stats from LeetCode GraphQL API. Runs automatically on every push and daily via `.github/workflows/sync-and-deploy.yml`.
- **Up-to-Date Resume PDF:** Built-in crisp 1-page A4 resume at `/Prabhat_Ranjan_Singh_Resume.pdf`.
- **Zero-Cost Direct Email:** Contact form delivers directly to inbox via FormSubmit with `mailto:` fallback.

## Local Development

```bash
npm install
npm run dev          # Local dev server (http://localhost:5173)
npm run dev -- --host # Test on mobile over same Wi-Fi
npm run sync         # Manually sync GitHub + LeetCode stats
npm run build        # Production build (dist/)
npm run preview      # Preview production bundle (http://localhost:4173)
```

## Deploy to GitHub Pages
1. Push to `master`.
2. In GitHub repo **Settings → Pages → Build and deployment → Source**, select **GitHub Actions**.
3. The workflow automatically syncs stats, builds `dist/`, and deploys to `prabhattopi.github.io`.

*(Manual deploy option: `npm run deploy`)*
