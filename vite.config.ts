import { defineConfig } from 'vite';
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';

import { FULL_NAME, ROLE, ABOUT, CONTACT_DETAILS, SITE_URL } from './src/data/me.ts';

const siteUrl = `${SITE_URL.replace(/\/+$/, '')}/`;
const description = ABOUT.replace(/\s+/g, ' ').trim();

const jsonLd = JSON.stringify({
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: FULL_NAME,
  jobTitle: ROLE,
  url: siteUrl,
  description,
  email: CONTACT_DETAILS.email,
  sameAs: [CONTACT_DETAILS.github, CONTACT_DETAILS.linkedin],
});

const robotsTxt = `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}sitemap.xml\n`;

const buildSitemapXml = () => `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${siteUrl}</loc>
    <lastmod>${new Date().toISOString().slice(0, 10)}</lastmod>
    <priority>1.0</priority>
  </url>
</urlset>
`;

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    {
      name: 'site-metadata',
      transformIndexHtml(html) {
        return html
          .replace(/\{\{FULL_NAME\}\}/g, FULL_NAME)
          .replace(/\{\{ROLE\}\}/g, ROLE)
          .replace(/\{\{DESCRIPTION\}\}/g, description)
          .replace(/\{\{SITE_URL\}\}/g, siteUrl)
          .replace(/\{\{JSON_LD\}\}/g, jsonLd);
      },
      configureServer(server) {
        server.middlewares.use('/robots.txt', (_req, res) => {
          res.setHeader('Content-Type', 'text/plain; charset=utf-8');
          res.end(robotsTxt);
        });
        server.middlewares.use('/sitemap.xml', (_req, res) => {
          res.setHeader('Content-Type', 'application/xml; charset=utf-8');
          res.end(buildSitemapXml());
        });
      },
      generateBundle() {
        this.emitFile({ type: 'asset', fileName: 'robots.txt', source: robotsTxt });
        this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source: buildSitemapXml() });
      },
    },
  ],
});
