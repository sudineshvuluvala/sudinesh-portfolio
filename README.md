# Sudinesh Reddy Vuluvala — Developer Portfolio

Personal portfolio built with **React 19**, **Vite 7**, **React Router 7**, **Bootstrap 5 (grid & utilities)**, **GSAP**, and **EmailJS**, deployed on Vercel at [https://sudinesh-portfolio.vercel.app](https://sudinesh-portfolio.vercel.app).

## Implemented Features
- **Stark-Tech HUD & Editorial Light Theme:** Dark Marvel-inspired palette (`#07090E`, `#0F131C`, `#E23636`, `#F5B544`, `#5CD6FF`) with a persisted Editorial Light theme toggle and self-hosted `Rajdhani`, `Inter`, and `JetBrains Mono` fonts.
- **Interactive Navigation & Quick Jump (`Ctrl/Cmd+K`):** Sticky navbar with `IntersectionObserver` active section tracking, keyboard-accessible command palette, and skip-to-content link.
- **Interactive Dossier Terminal:** Read-only terminal card supporting `whoami`, `skills`, `projects`, `certs`, `contact`, `clear`, and `help` (plus touch preset buttons).
- **Evidence-Backed Skills:** Interactive skill chips showing which documented projects or credentials support each technology.
- **Projects & Mission Debrief Routes (`/projects` & `/projects/:id`):** Category filters, search, quick-view modal, and dedicated per-project debrief pages.
- **Experience & Credentials Vault (`/experience` & `/certifications`):** Internship timeline linked to certificates, category-filtered certificate gallery, and accessible lightbox with PDF downloads.
- **Contact (`/contact`):** EmailJS integration with field validation, honeypot, cooldown, `aria-live` status announcements, and a `mailto:` fallback.
- **SEO & Security:** Per-route `usePageMeta`, `robots.txt`, `sitemap.xml`, `og-image.png`, JSON-LD `Person` schema, post-build route prerendering (`scripts/prerender.mjs`), and security headers in `vercel.json`.

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
```

## Environment Variables (EmailJS)
Copy `.env.example` to `.env.local` and set:
- `VITE_EMAILJS_SERVICE_ID`
- `VITE_EMAILJS_TEMPLATE_ID`
- `VITE_EMAILJS_PUBLIC_KEY`
