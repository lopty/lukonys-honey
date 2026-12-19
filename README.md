# Lukonys Honey

An independent, static storefront for Lukonys Honey. White shopping surfaces, restrained pink borders, solid black product actions, real green WhatsApp logos and **Inter throughout**, with weight variations. The original business logo and original catalogue photography are retained.

## Run locally

Requires Node.js 20 or newer; no dependency installation is needed.

```powershell
npm run dev
npm run build
npm run check
```

The preview is at http://localhost:4321 and binds only to localhost. The current build is a local review site; it does not change the existing WordPress website, DNS or live orders. Deploy the contents of `dist/` to a suitable static host when ready.

## Current visual system

- Four full-width photographic campaigns for classic honey, fruit blends, chocolate/herbal flavours and gifting. Each is one continuous image with one uniform 24% dark overlay. There is no split background, fade-to-white or isolated cutout in the hero.
- Hero slides advance every five seconds and loop indefinitely, continuing forward from the last slide to the first. Hover and focus do not stop the loop, and every new visit starts automatically regardless of older saved pauses. Dots, keyboard arrows, swipe and an explicit Pause/Play control remain available. Hidden/offscreen content and open dialogs suspend the timer until the banner is visible again. Reduced-motion CSS removes transition movement while the photos continue changing. The footer decorative-motion preference is separate.
- **Circles are limited to category shortcuts.** Each category image has a fitted scale based on the subject bounds so the jar, lid and ribbon fit inside. Product cards, product details, editorial photos and serving cards use ordinary rectangular frames.
- The serving section shows fewer cards at once, with more spacing, shorter titles and one product line. Its image viewer links to the actual jar and supports inquiry additions.
- Hero and compact mobile section headings use longer, single lines rather than forced short stacks. Section links sit below the mobile heading when needed.
- Mobile has full-width search, category shortcuts, product browsing and a homepage bottom shopping navigation. There are no invented account, order or wishlist features.
- All photographs are still images. No video elements or MP4 requests are used. Earlier cutout hero and photo-motion exports are retained as archived creative files.

The one active type family is Inter, served locally as `public/fonts/inter-latin-v1.woff2`. Body copy uses weight 400, supporting controls 500 and headings/buttons 600. Source: https://fonts.google.com/specimen/Inter ; license: `public/fonts/OFL-Inter.txt`. Earlier type assets are unused.

The palette and controls are in `public/brand-theme.css`; category/hero/serving layouts are in `public/round-commerce.css`; deeper content layout is in `public/rich-content.css`.

## Content and SEO

The build contains 47 pages: 11 product pages, 17 audience/occasion guides, four collection hubs, five journal articles and their indexes, brand story, contact, FAQs, ordering/delivery, privacy and 404.

Product pages now have a descriptive H1, an overview, format/origin details, serving suggestions, a simple assembly idea, comparison with other flavours, jar-care guidance, product questions and links to relevant guides. Guide pages add practical explanation, related topics and one consolidated FAQ section. The homepage explains the range and how to choose; supporting and journal pages provide purpose-specific detail.

The content audit records approximately 930–1,030 words in each product page’s main content and 630–830 in the audience guides. These counts include supporting links and related content; they are an audit, not a reason to add filler. The homepage main content is approximately 1,260 words. `docs/content-audit.json` records per-page headings, FAQs, internal links and metadata length.

- Unique page titles and concise descriptions, canonical links and social metadata.
- Server-rendered, crawlable HTML with one H1 per page and working section anchors.
- Connected Organization, WebSite, WebPage/CollectionPage, Product, BlogPosting, BreadcrumbList, ItemList and FAQPage JSON-LD where relevant. FAQ markup is taken from the actual visible question/answer elements.
- A 46-URL sitemap, robots file, index control for the 404, and a descriptive `llms.txt`. Last-modified dates reflect this content revision on 19 December 2026.
- Redirect mappings for the original WooCommerce product addresses in `dist/_redirects`.

Current listed AED prices and sizes are verified in `docs/size-price-audit.json`, captured from the original live public catalogue on 19 December 2026. `product-options.mjs` is the source for each format’s price in integer minor units, image and source URL. The original catalogue currently exposes one format per product, not additional size variations. Do not invent larger or smaller sizes. Product Offer markup matches visible verified prices; stock and final delivery terms remain confirmed through WhatsApp. Ratings and reviews are not fabricated, and Google rich-result eligibility is not promised.

## Edit the site

| File | Purpose |
| --- | --- |
| `data.mjs` | Catalogue facts, base guides, hubs and journal |
| `product-content.mjs` | Individual flavour explanations, serving methods, comparisons and FAQs |
| `guide-content.mjs` | Tailored audience/occasion guide expansions and questions |
| `site-content.mjs` | Hub, journal and customer-care expansion copy |
| `content.mjs` | Content sections, internal links, metadata and structured graph |
| `campaigns.mjs` | Hero photography, headlines, labels and links |
| `stories.mjs` | Serving-card titles, images and product associations |
| `site.config.mjs` | Public domain, brand name and WhatsApp number |
| `build.mjs` | Static templates and generated files |

Rebuild after source changes. Bump the sitemap revision date only when the corresponding content changes, rather than changing it merely because a build ran.

## Photography and source records

Original product images remain the catalogue reference. Generated campaign scenes use those real product photos as identity references; they are marketing imagery, not customer photographs or filmed footage. Source PNGs, final prompts and public asset paths are in `creative-assets/photography-v2/README.md` and its manifest. The transparent derivatives used in category shortcuts are documented in `creative-assets/cutouts-v1/README.md`.

WhatsApp uses the recognizable green-and-white asset from https://commons.wikimedia.org/wiki/File:WhatsApp.svg , served locally. The supplied phone-message archive was inspected as a reference. Original product asset URLs remain in `asset-sources.json`.

The public product catalog was checked on 19 December 2026. Facts and food guidance sources are listed in `docs/content-sources.md`. The rewrite describes flavour and use; unsupported therapeutic claims from older supplier copy were not carried over. The source catalog does not provide a complete current ingredient/allergen/nutrition panel for every jar, so those details are requested for the exact product. No unverified percentages or certifications were invented.

## WhatsApp and privacy

The verified public number is **+971 52 899 7023**. Users collect jars, adjust quantities and add a note, then review and send their message in WhatsApp. The contact form prepares a message locally. Nothing is sent automatically; no checkout, payment, stock reservation or confirmed order happens on the website.

The inquiry list is stored in `lukonys-inquiry` local storage, with an in-memory fallback. Fonts, images and scripts are self-hosted. There are no advertising or analytics scripts. The preview server supports normal GET/HEAD and byte-range responses; earlier MP4s are not active content.

## Verification

The 47-page static build and local links pass. Content checks cover unique metadata, section anchors, visible FAQ/JSON-LD agreement, product entities, article entities and sitemap structure. Responsive browser checks cover 1440, 768, 390 and 320px, campaign changes, categories, product/guide/article layouts, search, filters, honey finder, inquiry quantities/persistence and image previews. Outgoing WhatsApp test navigation was intercepted; no message was sent.

Current screenshots and QA reports are in `screenshots/`.

## Sizes, prices and inquiries

Product pages show an explicit size control and its listed AED price. Confirmed additional formats can be added to the product’s `product-options.mjs` array with a unique key, label, priceMinor, image and source. The selector changes the image, unit price, prepared WhatsApp link and size query parameter together. Cards direct visitors to choose a size when several formats exist. Inquiry rows are keyed by product plus size, so different formats stay separate; older saved product-only rows migrate to the current default format. Product subtotals exclude delivery and remain inquiries, not placed orders. Prices are a verified build-time snapshot, not a live feed. Recheck the original store before publishing changes.

Run `node --test commerce.test.mjs` for format validation, saved-row migration, separate sizes and precise money calculations. The discovery links now use compact serving photography with one aligned title/arrow row, including on mobile.
