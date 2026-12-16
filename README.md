# Kyla Slays

Static salon booking website for **Kyla Slays**.

## Structure

- `index.html` — Home page, styles & upfront prices (with category filters & photo lightbox), studio story, and reviews
- `booking.html` — 5-step online booking & SMS text confirmation
- `contact.html` — Contact form (Messages/SMS handoff), hours, and studio location
- `js/prices.js` — Single source of truth for salon info, styles, prices, hours, promos, and formatting helpers
- `js/promo.js` — Site-wide promotion announcement banner
- `js/lightbox.js` — Full-size photo viewer
- `js/nav.js` — Shared mobile navigation toggle and salon info hydration
- `assets/style.css` — Shared styles across all pages
- `images/styles/` — Hairstyle photos

## Local Preview

```sh
npx serve .
```

## Deploy to Vercel

`vercel.json` enables `cleanUrls: true` and `trailingSlash: false` so routes like `/booking` map directly to `booking.html` with no build step required (Framework Preset: **Other**).
