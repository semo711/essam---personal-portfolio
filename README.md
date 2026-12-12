# ESSAM – Personal Portfolio

A bilingual (English / Arabic), static personal portfolio website for **Essam Zayed Al-Shaari**, Frontend Engineer & UI Developer. Designed with a hybrid aesthetic uniting luxury minimalism, creative frontend craft, and editorial typography.

---

## Technology Stack

- **Core**: React 19, TypeScript, Vite, Tailwind CSS 4
- **Routing**: React Router DOM (`/en/*` and `/ar/*` language-prefixed routes)
- **UI Primitives**: Radix UI Dialog & Slot, Lucide React, `cmdk` Command Palette
- **Motion**: Motion (`motion/react`) with global `prefers-reduced-motion` support
- **Internationalization**: `i18next` and `react-i18next` with full LTR / RTL mirroring
- **Forms & Validation**: React Hook Form + Zod (`@hookform/resolvers`)

---

## Installation & Development

```bash
npm install
npm run dev
```

The development server runs on `http://localhost:3000`.

### Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start Vite development server |
| `npm run build` | Build production static bundle into `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run TypeScript type check (`tsc --noEmit`) |

---

## Folder Structure

```text
src/
├── app/
│   ├── App.tsx
│   ├── router.tsx
│   └── providers/
│       ├── ThemeProvider.tsx
│       ├── LanguageProvider.tsx
│       └── MotionProvider.tsx
├── components/
│   ├── ui/               # Button, IconButton, Card, Container, SectionHeading, Badge, SectionDivider
│   ├── layout/           # Navigation, Footer, RootLayout
│   ├── shared/           # BrandLogo, ProjectCard, SkillCard, SocialLink, ThemeToggle, LanguageToggle, CommandPalette, BackToTop
│   └── animations/       # RevealAnimation, PageTransition, ScrollProgress, CustomCursor
├── features/
│   ├── home/             # HomePage and homepage editorial sections
│   ├── about/            # AboutPage
│   ├── projects/         # ProjectsPage & ProjectDetailPage case studies
│   ├── skills/           # SkillsPage
│   ├── experience/       # ExperiencePage
│   ├── contact/          # ContactPage
│   └── not-found/        # Bilingual 404 page
├── data/                 # Centralized typed data (projects, skills, experience, capabilities, social-links)
├── hooks/                # useDocumentMeta, useReducedMotionPreference
├── i18n/                 # i18next config + EN/AR translation dictionaries
├── lib/                  # utils.ts, constants.ts
├── styles/               # tokens.css, themes.css, animations.css, globals.css
└── types/                # Shared TypeScript interfaces

public/
├── icons/favicon.svg
├── resume/
│   ├── essam-cv-en.pdf
│   └── essam-cv-ar.pdf
├── robots.txt
└── sitemap.xml
```

---

## Customization

### Content & Portfolio Data
All portfolio records are isolated in `src/data/`:
- `src/data/projects.ts` — Add or update projects, case study sections, and optional `liveUrl` / `repositoryUrl`.
- `src/data/skills.ts` — Update categorized technologies and focus notes.
- `src/data/experience.ts` — Update verified academic and work milestones (including employer names and dates when ready).
- `src/data/capabilities.ts` — Update "What I Do" services.
- `src/data/social-links.ts` — Configure Email, GitHub, LinkedIn, and optional WhatsApp channels via environment variables or direct values.

### Contact Form Integration
Because this is a static website without a custom backend, configure a static form provider (such as Formspree, Basin, or Web3Forms) by setting `VITE_CONTACT_ENDPOINT` in your `.env` file (see `.env.example`). When unconfigured, the form validates input and provides an honest status message with a one-click clipboard copy option.

### Resume Files
Replace `public/resume/essam-cv-en.pdf` and `public/resume/essam-cv-ar.pdf` with your finalized PDF resumes whenever updated.

---

## Translation Management

- UI labels live in `src/i18n/locales/en/common.json` and `src/i18n/locales/ar/common.json`.
- Structured bilingual domain content uses `{ en: string; ar: string }` entries in `src/data/`.
- `LanguageProvider` automatically synchronizes the URL prefix (`/en` or `/ar`), `document.documentElement.lang`, `dir` (`ltr` / `rtl`), font families (`Manrope`/`Inter` vs. `IBM Plex Sans Arabic`/`Alexandria`), and `localStorage`.

---

## Theme Management

- Three modes: **Light**, **Dark**, and **System**.
- All colors are defined as semantic CSS variables in `src/styles/themes.css`.
- An inline pre-paint script in `index.html` applies the persisted or system theme before React mounts to prevent initial flash.

---

## Static Deployment

Build the production output with `npm run build` and deploy the generated `dist/` directory to any static host:
- **Vercel**: SPA rewrites are preconfigured in `vercel.json`.
- **Netlify / Cloudflare Pages**: Configure a catch-all rewrite `/* -> /index.html (200)` so direct visits to `/en/*` and `/ar/*` resolve smoothly.

> **Note on SPA SEO**: Client-side meta tags, OpenGraph tags, canonical links, `hreflang` links, JSON-LD `Person` schema, `robots.txt`, and `sitemap.xml` are included. For strict crawler snapshots of deep routes, pair static hosting with build-time prerendering if needed.
# essam---personal-portfolio
