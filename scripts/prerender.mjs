import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import profile from '../src/data/profile.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');
const templateHtml = fs.readFileSync(path.join(distDir, 'index.html'), 'utf8');

const SITE_URL = 'https://sudinesh-portfolio.vercel.app';

const routes = [
  {
    route: '/projects',
    title: `Projects | ${profile.name}`,
    description: profile.pageHeaders.projects.subtitle,
    heading: profile.pageHeaders.projects.title,
  },
  {
    route: '/experience',
    title: `Experience | ${profile.name}`,
    description: profile.pageHeaders.experience.subtitle,
    heading: profile.pageHeaders.experience.title,
  },
  {
    route: '/certifications',
    title: `Certifications | ${profile.name}`,
    description: profile.pageHeaders.certifications.subtitle,
    heading: profile.pageHeaders.certifications.title,
  },
  {
    route: '/education',
    title: `Education | ${profile.name}`,
    description: profile.pageHeaders.education.subtitle,
    heading: profile.pageHeaders.education.title,
  },
  {
    route: '/contact',
    title: `Contact | ${profile.name}`,
    description: profile.pageHeaders.contact.subtitle,
    heading: profile.pageHeaders.contact.title,
  },
  ...profile.projects.map((p) => ({
    route: `/projects/${p.id}`,
    title: `${p.title} | ${profile.name}`,
    description: p.description,
    heading: p.title,
  })),
];

function escapeHtml(str) {
  return String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

for (const item of routes) {
  const url = `${SITE_URL}${item.route}`;
  let html = templateHtml
    .replace(/<title>.*?<\/title>/s, `<title>${escapeHtml(item.title)}</title>`)
    .replace(
      /<link rel="canonical" href="[^"]*"\s*\/?>/,
      `<link rel="canonical" href="${escapeHtml(url)}" />`
    )
    .replace(
      /<meta property="og:url" content="[^"]*"\s*\/?>/,
      `<meta property="og:url" content="${escapeHtml(url)}" />`
    )
    .replace(
      /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/s,
      `<meta name="description" content="${escapeHtml(item.description)}" />`
    )
    .replace(
      /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/s,
      `<meta property="og:title" content="${escapeHtml(item.title)}" />`
    )
    .replace(
      /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/s,
      `<meta property="og:description" content="${escapeHtml(item.description)}" />`
    )
    .replace(
      /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/s,
      `<meta name="twitter:title" content="${escapeHtml(item.title)}" />`
    )
    .replace(
      /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/s,
      `<meta name="twitter:description" content="${escapeHtml(item.description)}" />`
    );

  // Provide real static fallback inside #root for crawlers before React hydrates
  const noscriptFallback = `<div id="root"><noscript><main><h1>${escapeHtml(
    item.heading
  )}</h1><p>${escapeHtml(item.description)}</p></main></noscript></div>`;
  html = html.replace('<div id="root"></div>', noscriptFallback);

  const outDir = path.join(distDir, item.route.replace(/^\//, ''));
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(path.join(outDir, 'index.html'), html, 'utf8');
}

console.log(`Prerendered ${routes.length} routes into dist/.`);
