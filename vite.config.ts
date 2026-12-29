import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { site } from './src/config/site'

const escapeHtml = (value: string) =>
  value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

/** Writes the SEO title, description and structured data from the config into index.html. */
function seo(): Plugin {
  return {
    name: 'mannara-seo',
    transformIndexHtml(html) {
      const base = site.url.replace(/\/$/, '')
      const jsonLd = {
        '@context': 'https://schema.org',
        '@type': 'Organization',
        name: site.name,
        description: site.seo.description,
        address: {
          '@type': 'PostalAddress',
          addressLocality: site.location.town,
          addressRegion: site.location.state,
          addressCountry: 'IN',
        },
        ...(base && { url: base }),
        ...(site.social.instagram && { sameAs: [site.social.instagram] }),
      }
      const tags = [
        `<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>`,
        // Absolute URLs need the live domain, so these appear once `url` is set.
        ...(base
          ? [
              `<link rel="canonical" href="${escapeHtml(base)}/" />`,
              `<meta property="og:url" content="${escapeHtml(base)}/" />`,
              `<meta property="og:image" content="${escapeHtml(base + site.seo.shareImage)}" />`,
            ]
          : []),
      ]
      return html
        .replace(/%SEO_TITLE%/g, escapeHtml(site.seo.title))
        .replace(/%SEO_DESCRIPTION%/g, escapeHtml(site.seo.description))
        .replace('</head>', `    ${tags.join('\n    ')}\n  </head>`)
    },
  }
}

export default defineConfig({
  plugins: [react(), tailwindcss(), seo()],
})
