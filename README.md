# HC Originals

A cinematic, multi-persona portfolio for **Harshada Chandel** — built with **Next.js 16 (App Router + Turbopack)**, **React 19**, **TypeScript**, and **Tailwind CSS**.

Inspired by streaming-platform profile switching, the site opens with a brand ident animation and routes visitors into distinct views for **Developer**, **Designer**, **Product Manager**, and **About Me**, alongside deep-dive engineering projects and UI/UX case studies.

![HC Originals Projects Showcase](./public/projects/_shared/projects-page.png)

## Features

- **Brand Intro & Profile Hub:** Animated opening ident (`/`) transitioning into a four-profile selector (`/profiles/`).
- **Dedicated Role Experiences:** Tailored homepages, navigation, resumes, and visual systems for AI/ML Engineering (`/developer/`), UI/UX & Brand Design (`/designer/`), and Product Management (`/product-manager/`).
- **Interactive Projects Showcase (`/projects/`):** Split-view detail screen and browseable carousel with multi-slide galleries, live GIF demos, tech stacks, highlights, and GitHub links.
- **Certificates Vault (`/developer/`):** Interactive certificate gallery (`components/Certificates.tsx`) that auto-attaches files placed in `public/certificates/`.
- **Kawaii Companion:** Interactive floating companion widget (`components/companion/`) with 12 expressive WebP states reacting across your journey.
- **Image Slots Sync:** `scripts/sync-images.mjs` runs automatically before `dev` and `build` (`predev` / `prebuild`) to connect local replacements placed in `public/slots/`.
- **Case Studies:** Dedicated interactive pages with lightboxes, screen galleries, and embedded prototypes for **Cop Cultural**, **ASR Aviation**, **Fundora**, **Campus Adda**, and **Dunkel Braun**.
- **Smooth Motion & Scroll:** Powered by `lenis` and `motion`, with custom micro-interactions, reveals, and responsive mobile navigation.
- **SEO Ready:** Dynamic `robots.txt`, `sitemap.xml`, canonical metadata, Open Graph cards, and Twitter Card metadata.

## Routes

| Route | Description |
| :--- | :--- |
| `/` | HC Originals animated brand intro |
| `/profiles/` | Profile switcher (Developer, Designer, Product Manager, About Me) |
| `/developer/` | AI/ML & full-stack engineering portfolio |
| `/designer/` | UI/UX, product design, and creative portfolio (Selected Work & Bonus Episodes) |
| `/product-manager/` | Product thinking, AI products, toolkit, and strategy portfolio |
| `/about/` | Personal story, timeline, and interactive 3D showcase |
| `/projects/` | Featured engineering projects detail & carousel showcase |
| `/cop-cultural/` | Streetwear e-commerce web & mobile case study |
| `/asr-aviation/` | Aviation web & mobile experience case study |
| `/fundora/` | Fintech investor & startup dashboard case study |
| `/campus-adda/` | Campus discovery & food ordering mobile app case study |
| `/dunkel-braun/` | Shopify bakery website redesign case study |

## Featured Projects

- **ContextGalaxy** — Graph-based AI memory workspace with React Flow, PostgreSQL, and 384-D embeddings ([GitHub](https://github.com/Hcxgraphics/Context-Galaxy)).
- **AiToon** — Agentic AI multi-panel comic editor studio built with LangGraph, Next.js, and FastAPI ([GitHub](https://github.com/Hcxgraphics/AiToon)).
- **Rakshak** — Multi-model YOLOv8/PyTorch public safety surveillance & analytics platform ([GitHub](https://github.com/Hcxgraphics/Rakshak-AI-Survelliance-System)).
- **Missing Person Identification Portal** — Full-stack GAN-based face age progression portal using LATS ([Live](https://missing-person-portal.vercel.app/) · [GitHub](https://github.com/Hcxgraphics/Missing_PersonPortal)).
- **MargSetu** — Real-time smart ambulance routing & emergency analytics platform ([GitHub](https://github.com/Hcxgraphics/MargSetu)).

## Tech Stack

- **Framework:** Next.js `^16.5.3` (App Router, Turbopack)
- **UI:** React `^19.3.1`, TypeScript `^7.1.2`
- **Styling:** Tailwind CSS `^3.4.19`, PostCSS, Autoprefixer, Material Symbols
- **Animation:** Lenis (`^1.3.32`), Motion (`^15.0.3`)
- **Typography:** Playfair Display, Raleway, Red Hat Mono, Caveat

## Project Structure

```text
hc-originals/
├── app/                     # App Router route groups, layouts, pages, content.json, robots.ts, sitemap.ts
├── components/              # Shared React UI components (Hero, SiteNav, MobileNav, ProfileBar, TheEnd, etc.)
├── data/                    # Typed content modules (projects, experience, heroes, navigation, contact, etc.)
├── lib/                     # Helpers (SEO metadata, image optimization, reveals)
├── public/
│   ├── projects/            # Project covers, dashboards, GIF demos, and case-study screens
│   ├── certificates/        # Certificates Vault files auto-linked to data/certifications.ts
│   ├── companion/           # 12 expressive WebP sprites for the Kawaii Companion widget
│   ├── slots/               # Local drop-in image slots synced via scripts/sync-images.mjs
│   ├── resumes/             # Downloadable Developer, Designer & Product Manager PDF resumes
│   ├── avatars/             # Profile selector avatars
│   ├── assets/              # Brand marks and shared graphics
│   └── media/               # Additional skills and bonus artwork
├── scripts/
│   └── sync-images.mjs      # Pre-dev/pre-build script wiring public/slots/ files
├── tw/                      # Per-page Tailwind stylesheets & configs
├── next.config.ts
├── tailwind.config.js
└── package.json
```

## Getting Started

### Prerequisites

- **Node.js** 18.18+ (tested with v22.17.1)
- **npm** 9+

### Run Locally

```bash
git clone https://github.com/Hcxgraphics/hc-originals.git
cd hc-originals
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build

```bash
npm run build
npm run start
```

### Environment Variables

| Variable | Description | Default |
| :--- | :--- | :--- |
| `NEXT_PUBLIC_SITE_URL` | Base URL used for canonical links, Open Graph URLs, `robots.txt`, and `sitemap.xml` | `http://localhost:3000` |

## Updating Project Media

Project imagery lives under `public/projects/<project-slug>/`. See [`public/projects/README.md`](./public/projects/README.md) for the exact filenames mapped to each project and case study. After replacing files, clear `.next` and restart the server if needed.

## Connect

- **Email:** harshadachandel28work@gmail.com
- **LinkedIn:** [linkedin.com/in/harshadachandel](https://linkedin.com/in/harshadachandel)
- **GitHub:** [github.com/Hcxgraphics](https://github.com/Hcxgraphics)
