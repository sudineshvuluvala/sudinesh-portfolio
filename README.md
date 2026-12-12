# Sudinesh Reddy Vuluvala — Portfolio

A high-craft, bespoke portfolio engineered with **React 19**, **Vite 7**, **React Router DOM (`BrowserRouter`)**, **Bootstrap 5**, **Bootstrap Icons**, and an **Editorial Bento + Swiss Precision** design system (`Obsidian Dark` & `Editorial Light` dual themes).

## Highlights & Architecture

- **Editorial Bento Hero Matrix**: Asymmetrical bento grid combining editorial serif + geometric typography, live status telemetry, framed portrait dossier with crosshair markers, and a 4-metric impact matrix.
- **Interactive Security & Portfolio CLI Terminal (`sudinesh@sec-ops:~`)**: Visitors can click preset commands (`whoami`, `skills`, `projects`, `certs`, `contact`, `clear`) or type custom commands directly in the terminal.
- **Command Palette (`Ctrl+K` / `Quick Jump`)**: Instant keyboard-accessible navigator to jump to any route, inspect case studies, copy contact email, download the CV, or toggle color themes.
- **Dual Theme Engine (`Obsidian Dark` & `Editorial Light`)**: Persistent theme switcher (`localStorage`) with custom CSS variables, architectural grid backdrop, and radial ambient illumination.
- **Interactive Filtering & Search**:
  - **Technical Arsenal (`Skills`)**: Filterable across `All Domains`, `Security`, `Engineering`, `AI & Data`, and `Core`.
  - **Case Studies (`Projects`)**: System architecture pipeline step-by-step visualization and domain filtering.
  - **Verified Credentials Vault (`Certifications`)**: Category tabs (`All`, `Cybersecurity`, `Internships`, `AI, Data & Quantum`), live search input, and an interactive Lightbox Inspector with keyboard (`←` / `→` / `Esc`) navigation.
  - **Direct Dispatch (`Contact`)**: One-click clipboard copy for email, phone, and formatted inquiry text alongside `mailto:` client launch.

## Run locally

```bash
npm install
npm run dev
```

Vite normally starts at `http://localhost:5173`.

## Production build

```bash
npm run build
npm run preview
```

## Routes

- `/` — Home (Editorial Bento Hero, Core Capabilities, Technical Arsenal, Featured Case Studies, Career Ledger, Academic Dossier, Verified Credentials)
- `/projects` — Case Studies with System Architecture Pipelines & Domain Filter
- `/experience` — Career & Internship Ledger
- `/certifications` — Verified Credentials Vault with Category Filter, Search & Lightbox Modal
- `/education` — Academic Dossier & Executive Summary
- `/contact` — Direct Dispatch & Communications Hub
- `*` — 404 Route Unresolved

## Assets

- `public/profile.jpg` — Professional profile photograph
- `public/hero.jpg` — Outdoor banner photograph
- `public/Sudinesh_Reddy_Vuluvala_CV.pdf` — Resume PDF linked across all Download CV actions and Command Palette
- `public/certificates/` — JPG preview images rendered from the certificate PDFs
- `public/certificate-pdfs/` — Original certificate PDFs
