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

- [ ] `contact.whatsappNumber` — country code and number, digits only
- [ ] `social.instagram` — profile URL
- [ ] `url` — live domain (enables canonical and share-image tags)
- [ ] Product weight, price, ingredients and shelf life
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
