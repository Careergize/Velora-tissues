# Velora Tissues mobile UX audit

The optimisation is in the existing Vite and React storefront. The audit covers the homepage, catalogue, all five canonical product pages, About, Quality & Manufacturing, For Business, Contact, and the bulk quotation and distributor form presets.

## Initial findings and fixes

| Area | Observed before | Implemented |
| --- | --- | --- |
| Header and mobile navigation | The 320–768px header exposed the logo and menu toggle. The menu was an absolute panel without a modal focus boundary, background scroll lock or backdrop dismissal. Enquiry access was inside the panel. | Added a compact header enquiry link and a native modal drawer with a close button, expandable product links, safe-area padding, scroll lock, and an animated backdrop. Kept the desktop navigation. |
| Homepage hero | The 320px first screen only showed the top of the product composition. The 4:3 crop also cut the tissue box close to the right edge in the full-page capture. | Reduced the mobile heading and vertical spacing, removed the mobile entrance animation, and used a centred 3:2 crop. The tissue box and product grouping are visible in the first 320px screen. |
| Homepage collection | All five previews stacked at 320–430px, extending the scroll before the production and business sections. | Kept one full-width lead card, followed by two pairs. The image and title of each card link directly to its detail page. Paired cards advertise smaller image slots to the browser. |
| Catalogue | The single-column phone layout was readable. The napkin size buttons wrapped by intrinsic label width, and tablet search controls could use the available row more consistently. | Kept the editorial cards, copy, specifications and enquiry actions. Aligned size controls in two or three columns based on available width and made search use the mobile row. |
| Product detail | Galleries required tapping the view labels. The napkin guide displayed selector buttons and enquiry links above a separate comparison diagram at 320–430px. | Added left and right swipe, kept the labelled gallery controls, and announced the active image. Merged size selection and visual comparison on phones and tablet into six same-scale illustrations in a two-column grid with one dynamic WhatsApp link. |
| B2B conversion | The forest-green content and hospitality image were both present. The 320px card used a tall image below the two conversion links. | Preserved content and image and used a 16:9 crop on mobile with the tissue dispenser as the focal point. Both conversion links keep their form presets. |
| Contact and footer | The contact form already used labelled fields and appropriate input types. Its grid allowed two columns beyond 540px. A 320px footer put the full street address in one half-width column. | Kept native validation and field autocomplete. Stacked fields through 768px and disabled the submit button after preparing a message, with a retry link. Gave the address full width and enlarged footer link targets. |

## Screenshot evidence

- [320px homepage first-screen comparison](.openai/mobile-audit/home-320-comparison.png)
- [Homepage before](.openai/mobile-audit/before/320-home.png) · [Homepage after](.openai/mobile-audit/final/320-home.png)
- [Napkin detail before](.openai/mobile-audit/before/320-products-tissue-napkins.png) · [Napkin detail after](.openai/mobile-audit/final/320-products-tissue-napkins.png)
- [Catalogue before](.openai/mobile-audit/before/390-products.png) · [Catalogue after](.openai/mobile-audit/final/390-products.png)
- [Contact before](.openai/mobile-audit/before/390-contact.png) · [Contact after](.openai/mobile-audit/final/390-contact.png)
- [Updated drawer at 390px](.openai/mobile-audit/final/390-menu.png)

The [live](.openai/mobile-audit/live/), [local baseline](.openai/mobile-audit/before/) and [local final](.openai/mobile-audit/final/) folders each contain 143 full-page PNGs. File names begin with the viewport width and include the route or enquiry intent. The baseline came from the preserved pre-change build. At 320px, the full homepage went from 6,191 to 4,948 CSS px in the captures, about 20% shorter.

## Browser and desktop verification

| Check | Result |
| --- | --- |
| Mobile and tablet viewport matrix | All 13 route and enquiry states rendered at 320×568, 360×800, 375×667, 390×844, 393×852, 412×915, 430×932 and 768×1024. No horizontal overflow was measured. |
| Desktop viewport matrix | All 13 states rendered at 1440×900, 1920×1080 and 2560×1440. The desktop header and category dropdown passed checks at all three widths. Visual comparisons covered the hero, catalogue, product detail, business and contact layouts. No horizontal overflow was measured. |
| Navigation and product touch interactions | The drawer opened, focused its close control, locked background scroll, prevented focus from escaping into the page, exposed five product links and closed via Escape, a backdrop tap or navigation. All five galleries responded to a swipe. All six guide choices updated the WhatsApp message. Catalogue touch filtering and size propagation passed. |
| Enquiry | General, business, bulk, distributor and product form presets and required-name validation passed. The outgoing URL encoded the entered name and selected napkin size. Business closing links preserved their quotation and distributor intents. |
| Build | `npm run build` and `git diff --check` passed. The repository has no test script. Chrome ran 34 functional assertions successfully. |

[Mobile visual review](.openai/mobile-audit/mobile-first-screens.png) · [Desktop before](.openai/mobile-audit/desktop-before.png) · [Desktop after](.openai/mobile-audit/desktop-after.png) · [Functional results](.openai/mobile-audit/final/functional.json) · [Final viewport measurements](.openai/mobile-audit/final/measurements.json)

## Mobile performance

The 390×844 Chrome lab comparison used DPR 2, 4× CPU throttling, 80 ms latency, 10 Mbps downstream and disabled HTTP caching. The timing values below are medians from three alternating runs per build. The initial transfer values cover the observation window and the full-page values also load the below-fold images. The browser did not expose transfer sizes for some cross-origin resources, including external fonts. Byte-based figures use decimal kB.

| Route | LCP, ms | FCP, ms | TBT, ms | Lab CLS |
| --- | ---: | ---: | ---: | ---: |
| Home | 604 → 840 | 604 → 840 | 52 → 146 | 0.000 → 0.000 |
| Products | 960 → 920 | 472 → 472 | 6 → 32 | 0.000 → 0.000 |
| Tissue Napkins | 976 → 920 | 492 → 464 | 8 → 30 | 0.000 → 0.000 |

The baseline had an intermittent 0.632 shift on Tissue Napkins and a 0.074 shift on Products in the alternating runs. Every final sample was below 0.01. The final catalogue had a 2,944 ms LCP in one of three runs, and median homepage LCP and TBT increased.

| Route | Initial page transfer | Initial image transfer | JS transfer | Full-page transfer |
| --- | ---: | ---: | ---: | ---: |
| Home | 353.7 → 361.8 kB | 254.9 → 262.0 kB | 92.1 → 92.4 kB | 744.5 → 556.9 kB |
| Products | 360.8 → 322.4 kB | 254.9 → 214.9 kB | 97.8 → 98.6 kB | 577.8 → 539.4 kB |
| Tissue Napkins | 264.7 → 289.1 kB | 158.7 → 181.6 kB | 97.8 → 98.6 kB | 376.0 → 337.6 kB |

Full-page transfer fell by 25% on Home, 7% on Products and 10% on Tissue Napkins. Initial image transfer increased on Home and Tissue Napkins as the revised layouts brought more imagery into the browser’s lazy-load range.

At this viewport the browser selected the new 37.8 kB mobile hero WebP instead of the 77.9 kB candidate. The desktop preload and image candidates remain on their original widths. The late-rendering footer caused the largest shifts on lazy routes in the baseline. Reserving the first mobile screen for the route loading state reduced those shifts.

The audit used Chrome profiling. Lighthouse scores and field data, including INP, are unavailable. LCP and CLS values above are lab observations and do not establish a field Core Web Vitals pass.

[Lab timing samples](.openai/mobile-audit/comparison/performance.json) · [Baseline full transfer](.openai/mobile-audit/before/full-transfer.json) · [Final full transfer](.openai/mobile-audit/final/full-transfer.json)

## Accessibility and scope

- Chrome checks exercise modal focus, Escape, backdrop dismissal, route changes, and selection state. The site retains browser zoom and reduced-motion support. Product, gallery, filter and primary enquiry buttons target at least 44 CSS px in height.
- The catalogue and detail pages use the existing responsive WebP sets and route-level splitting. All gallery close-ups are cropped views of the existing illustrative photographs. The current product data has no named variants, so the existing variant support remains available without inventing specifications.
- The footer preserves the existing company, product, business, contact and copyright information. The source has no verified social profiles or standalone legal policy destinations.
- The audit uses headless Chrome and simulated touch. It does not establish WCAG 2.2 AA conformance or physical-device Safari behaviour. WhatsApp URL content was tested without sending a real enquiry. The recipient number matches the existing site contact data.
- No sticky enquiry bar was added. The header enquiry shortcut and the contextual product actions are available without adding a second sticky control.

## Files modified

- `index.html` supplies the viewport safe-area setting.
- `src/index.css` contains responsive navigation, typography, hero, collection, B2B, form and footer rules. `src/App.jsx` marks the lazy route loading state so mobile CSS can reserve its space.
- `src/components/Navbar.jsx` implements the mobile modal navigation and compact enquiry entry.
- `src/pages/Home.jsx`, `src/components/ProductCard.jsx`, `src/data/brandImages.js` and `vite.config.js` coordinate responsive image slots, campaign sources and preloads. `public/images/velora-hero-864.webp` is the additional mobile candidate.
- `src/components/ProductGallery.jsx`, `src/components/ProductOptions.jsx`, `src/components/NapkinSizeGuide.jsx` and `src/pages/Products.css` implement gallery and size interaction.
- `src/components/ContactForm.jsx` guards repeat handoffs and exposes the prepared link.
- `.gitignore` excludes the generated screenshot and profiling artifacts.
