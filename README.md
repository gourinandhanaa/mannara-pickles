# MANNARA Pickles

A one-page, frontend-only website (React, TypeScript, Tailwind CSS) for brand presence and WhatsApp enquiries.

## Run it

```bash
npm install
npm run dev
```

`npm run build` writes the production site to `dist/`, which any static host can serve.

## Edit your details

Everything lives in [`src/config/site.ts`](src/config/site.ts).

Before going live:

- [x] `contact.whatsappNumber` — country code and number, digits only
- [x] `social.instagram` — profile URL
- [ ] `url` — replace the placeholder domain (see SEO below)
- [ ] Check product details (sizes, prices, ingredients and shelf life are in)
- [ ] Real photographs (below)
- [ ] Check the story text in `src/sections/Story.tsx`

## Replacing the artwork

The images in `public/images` are original illustrations standing in for photography.
Add your photos to that folder and update the paths and alt text in the config.

| Image   | Suggested size |
| ------- | -------------- |
| Hero    | 1000 × 1200    |
| Story   | 1000 × 1250    |
| Product | 1000 × 1125    |
| Share   | 1200 × 630     |

## SEO

`npm run build` pre-renders the page and writes `robots.txt` and `sitemap.xml` into `dist/`.
Title, description and share image are set under `seo` in the config; structured data comes from the business and product details there.

### After buying a domain

1. Set `url` in `src/config/site.ts`, e.g. `https://www.yourdomain.in`, then run `npm run build` and publish `dist/`.
2. In [Google Search Console](https://search.google.com/search-console), add the domain, submit `sitemap.xml`, and use URL Inspection → Request indexing.
3. Test the live page in the [Rich Results Test](https://search.google.com/test/rich-results), [Schema validator](https://validator.schema.org) and [PageSpeed Insights](https://pagespeed.web.dev).
4. Create a [Google Business Profile](https://www.google.com/business/) so the brand can appear in local searches.

### Check locally

```bash
npm run build
npm run preview
```

View the page source: the title, meta tags, JSON-LD and page text should all be there. Also open `/robots.txt` and `/sitemap.xml`.
