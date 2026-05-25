<div align="center">

# 🌐 Global Data Dashboard

**An interactive 3D telemetry visualization combining Astro's static speed with WebGL power.**

[![Astro](https://img.shields.io/badge/Astro-6.1.2-FF5D01?style=for-the-badge&logo=astro&logoColor=white)](https://astro.build/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.2.2-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Sitemap](https://img.shields.io/badge/SEO-Sitemap_Ready-67E8F9?style=for-the-badge)](https://docs.astro.build/en/guides/integrations-guide/sitemap/)
[![Netlify](https://img.shields.io/badge/Netlify-Deploy-00C7B7?style=for-the-badge&logo=netlify&logoColor=white)](https://netlify.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow?style=for-the-badge)](LICENSE)

<br/>

*Immerse yourself in a cyberpunk-inspired control center. This dashboard renders a high-performance 3D Earth using Three.js, wrapped in a lightweight, lightning-fast Svelte UI, providing an optimal mix of static SEO delivery and heavy client-side graphics.*

</div>

---

## ✨ Highlights

- **Interactive 3D Globe:** A wireframe Earth mesh with glowing telemetry nodes powered by WebGL/Three.js.
- **Ultra-Fast Svelte HUD:** Complex data panels and counters run without virtual DOM overhead, strictly within client islands.
- **Glassmorphic UI:** Built purely with Tailwind CSS 4 utilities for a modern cyberpunk aesthetic.

> **Note:** The data displayed in the HUD (Active Nodes, Threat Level) and the particles rendered on the 3D Globe are currently mocked and run independently. In a future update, they will be synchronized to reflect real-time backend telemetry via WebSockets or SSE.

---

## 🧭 Pages

- `/` - Main landing page (3D Dashboard)
- `/robots.txt` - Crawler rules generated dynamically
- `/sitemap-index.xml` - Auto-generated sitemap

---

## 🛠️ Tech Stack

| Layer | Technology |
|------|------------|
| Framework | Astro 6 |
| Language | TypeScript |
| UI | Svelte 5, Three.js |
| Styling | Tailwind CSS 4 |
| SEO | `@astrojs/sitemap`, canonical metadata, robots.txt |
| Hosting | Static deployment ready (Netlify optimized) |

---

## 🚀 Local Development

### 📦 Install

```bash
npm install
```

### ▶️ Run dev server

```bash
npm run dev
```

### 🏗️ Build

```bash
npm run build
```

---

## 📁 Project Structure

```text
astro-global-data-dashboard/
├── public/
│   ├── favicon.svg
│   └── og.svg
├── src/
│   ├── components/
│   │   ├── Globe.svelte
│   │   └── HudOverlay.svelte
│   ├── layouts/
│   │   └── Layout.astro
│   ├── pages/
│   │   ├── index.astro
│   │   └── robots.txt.ts
│   └── styles/
│       └── global.css
├── .gitignore
├── astro.config.mjs
├── LICENSE
├── netlify.toml
├── package-lock.json
├── package.json
├── README.md
└── tsconfig.json
```

---

## 🌐 Deployment

### 🌐 Netlify (Recommended)

1. Push your code to GitHub
2. Connect repository to Netlify
3. Build settings are auto-configured via `netlify.toml`
4. Deploy

[![Deploy to Netlify](https://www.netlify.com/img/deploy/button.svg)](https://app.netlify.com/start)

---

## 📄 License

MIT License. See `LICENSE`.
