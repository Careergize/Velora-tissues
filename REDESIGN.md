# Velora redesign handoff

## Audit

The starting site used React 19, Vite and React Router with global CSS, page-specific stylesheets and an animated hero. The homepage carousel loaded multiple concept images, rotated automatically and featured four of the five products. Category links, cards, values and promotional sections duplicated some discovery paths. The catalogue offered search, sorting and filters. Product details showed placeholders for unspecified measurements and packaging. The initial HTML shared one title across routes.

The repository contained no working enquiry API, CMS, shopping cart or analytics integration. Contact and product enquiries opened the existing Velora WhatsApp number. The catalogue confirmed five categories and listed six tissue napkin sizes. Four supplied photos documented the production unit. The five individual packaging images and existing hero were labelled as illustrative concepts in the source documentation.

## Implementation

- Replaced the carousel with a single product-led campaign. Rebuilt the homepage around the collection, tissue texture, application links, the production unit and business enquiries.
- Introduced an ivory, sand, sage and forest palette, Cormorant Garamond and Manrope, a 12-column collection grid, a sticky responsive navigation disclosure and a shared footer.
- Retained catalogue search, category filtering and sorting. The responsive catalogue shows verified options and offers direct product WhatsApp enquiries. Detail pages include packaging views, applications, related products and bulk enquiries. The napkin detail page compares all six dimensions at a common scale and carries the selected size into its enquiry links.
- Added a business page and separate paths into the same enquiry form for bulk pricing and distribution. Product enquirers carry their product and selected napkin size into the form. WhatsApp remains the delivery channel.
- Centralised product data, links, metadata and design tokens. Removed unused carousel code and dependencies. Added responsive WebP assets, a responsive homepage hero preload, lazy loading for supporting images and route-level code splitting.
- Added a shared forest-green business section on the homepage and catalogue with quotation and distributor links and an original generated hospitality illustration.
- Added route metadata, canonical URLs, Open Graph cards, Organization, Product and BreadcrumbList structured data, a sitemap and robots directives. Legacy napkin and toilet-roll URLs remain available through Vercel redirects and client routing.

## Asset and content requirements

| Needed from Velora | Placement and format |
| --- | --- |
| Approved packaging photos for all five categories | Supply front, back and alternate-angle shots with the original Velora branding. Aim for at least 1,600 px on the long edge. The catalogue and detail pages currently use labelled concept images. |
| Coordinated photograph of multiple actual products | Replace the illustrative hero with a wide composition plus a portrait crop. Leave space around packs so their labels survive mobile cropping. |
| Verified macro photography | Provide close-ups of tissue folds, layers and embossing where applicable. The home texture section uses a labelled crop from an existing concept. |
| Lifestyle photography | Supply actual Velora products in a home, café or restaurant, hotel, office and commercial washroom. The setting section currently uses text and product links. |
| Product data and approved collateral | Confirm applicable material, ply, dimensions, sheet count or roll length, packaging, pack and carton quantities, and minimum order quantities. Supply a current catalogue and optional product datasheets. |
| Approved company resources | Provide official social URLs and legal copy for privacy and terms. Supply quality-control, sourcing, testing, certification and sustainability evidence for any claims Velora wants to publish. |

## Validation

- The production build completed. The initial JavaScript bundle is approximately 91 kB gzip. Main campaign imagery is available from approximately 22 kB at 480 px to 154 kB at 1,440 px.
- Build-output checks verified 11 canonical page files, unique route metadata, two legacy mappings, sitemap and robots content, and WebP variants for all five products.
- Browser checks covered desktop keyboard navigation and Escape dismissal, mobile navigation, mobile product zoom, napkin-size and product prefill, required field validation, tablet catalogue filtering and empty-state reset, distributor intent and a legacy toilet-roll redirect.
- In the production preview, the homepage had no horizontal overflow at 320, 768, 1,440 and 2,560 px. All five product detail pages loaded directly with their own titles. About, Manufacturing, For Business and Contact opened from the main navigation and fitted a 390 px viewport.
- An offline check verified the WhatsApp destination and decoded message fields. Delivery through WhatsApp requires a customer to send the message.
- Follow-up browser checks covered the catalogue at desktop, tablet and mobile widths, the six exact napkin outlines, keyboard size selection, and quotation and distributor form prefill. The hospitality illustration ships in two WebP sizes.
- Field Core Web Vitals, a full WCAG audit, browser-engine coverage and production host redirect behavior still require verification. The redesign was implemented in the checkout.
