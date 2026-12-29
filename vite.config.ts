import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { site } from './src/config/site.ts'

const escapeHtml = (value: string) =>
  value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

/** Writes SEO tags and structured data into index.html, and creates robots.txt and sitemap.xml. */
function seo(): Plugin {
  const base = site.url.replace(/\/$/, '')
  // A placeholder domain must never be published as the canonical address.
  const live = base !== '' && !base.endsWith('.example')
  const absolute = (path: string) => base + path

  const organizationId = live ? absolute('/#organization') : '#organization'
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': organizationId,
        name: site.name,
        description: site.seo.description,
        telephone: `+${site.contact.whatsappNumber}`,
        address: {
          '@type': 'PostalAddress',
          addressLocality: site.location.town,
          addressRegion: site.location.state,
          addressCountry: 'IN',
        },
        ...(live && { url: absolute('/'), logo: absolute('/images/logo.png') }),
        ...(site.social.instagram && { sameAs: [site.social.instagram] }),
      },
      // Only facts from the config: no ratings, reviews or availability.
      ...site.products.map((product) => ({
        '@type': 'Product',
        name: `${product.name} Pickle`,
        description: product.description,
        brand: { '@type': 'Brand', name: site.shortName },
        ...(live && { image: absolute(product.searchImage) }),
        offers: product.sizes.map(({ label, price }) => ({
          '@type': 'Offer',
          name: label,
          price,
          priceCurrency: 'INR',
          seller: { '@id': organizationId },
          ...(live && { url: absolute('/#products') }),
        })),
      })),
    ],
  }

  const meta = (key: 'name' | 'property', id: string, content: string) =>
    `<meta ${key}="${id}" content="${escapeHtml(content)}" />`

  const tags = [
    meta('property', 'og:site_name', site.name),
    meta('name', 'twitter:card', 'summary_large_image'),
    meta('name', 'twitter:title', site.seo.title),
    meta('name', 'twitter:description', site.seo.description),
    ...(live
      ? [
          `<link rel="canonical" href="${escapeHtml(absolute('/'))}" />`,
          meta('property', 'og:url', absolute('/')),
          meta('property', 'og:image', absolute(site.seo.shareImage)),
          meta('property', 'og:image:width', '1200'),
          meta('property', 'og:image:height', '630'),
          meta('property', 'og:image:alt', site.seo.shareImageAlt),
          meta('name', 'twitter:image', absolute(site.seo.shareImage)),
          meta('name', 'twitter:image:alt', site.seo.shareImageAlt),
        ]
      : []),
    `<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>`,
  ]

  return {
    name: 'mannara-seo',
    transformIndexHtml: (html) =>
      html
        .replace(/%SEO_TITLE%/g, escapeHtml(site.seo.title))
        .replace(/%SEO_DESCRIPTION%/g, escapeHtml(site.seo.description))
        .replace('</head>', () => `    ${tags.join('\n    ')}\n  </head>`),
    generateBundle() {
      if (this.environment.name !== 'client') return
      this.emitFile({
        type: 'asset',
        fileName: 'robots.txt',
        source: `User-agent: *\nAllow: /\n${live ? `\nSitemap: ${absolute('/sitemap.xml')}\n` : ''}`,
      })
      this.emitFile({
        type: 'asset',
        fileName: 'sitemap.xml',
        source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url><loc>${escapeHtml(absolute('/'))}</loc></url>\n</urlset>\n`,
      })
      if (!live) this.warn('site.url is still a placeholder: set your domain in src/config/site.ts before publishing.')
    },
  }
}

export default defineConfig({
  plugins: [react(), tailwindcss(), seo()],
})
