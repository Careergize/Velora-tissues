# Velora Tissues

Velora’s tissue and hygiene catalogue runs on React, React Router and Vite.

## Local development

```sh
npm ci
npm run dev
npm run build
```

Build output is written to `dist/`. The build emits route-specific HTML metadata, a sitemap and robots directives. Vercel routing in `vercel.json` serves the generated route files and defines permanent redirects for the two renamed product URLs. The app also handles the legacy links when served by a generic static host.

## Content and enquiries

Update `src/data/products.js` when Velora approves new product formats, specifications or contact details. The site uses the existing WhatsApp number, +91 8640990099. The form prepares a message with the selected product, size, enquiry type and other fields. Customers review and send it inside WhatsApp.

[Redesign handoff](./REDESIGN.md) covers the audit, visual assets, changes and validation.
