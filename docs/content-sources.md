# Content verification — 19 December 2026

The catalogue was checked using the original storefront and its public WooCommerce Store API: https://lukonyshoney.com/wp-json/wc/store/v1/products?per_page=100 . Verified identity fields include the 11 catalog names, listed formats, original product photographs, Lithuanian origin and flavour ingredients described by the supplier. The four-mini set is listed as 4 × 30g; exact current included flavours are not promised.

Reference product pages are built from each product’s `source` slug in `data.mjs`: `https://lukonyshoney.com/product/{source}/`. The original supplier descriptions include wellness/medical language that has not been reproduced as a claim. Full batch labels, allergens, nutrition figures and certifications were not supplied as verified current data and are not invented. Listed AED prices were subsequently verified directly from the live Store API on 19 December 2026; cached page/search prices were not used. See `size-price-audit.json` for the exact source records, image URLs, currency minor units and timestamp. These are build-time listed prices, not a browser live feed. Stock, final price and delivery remain confirmed on WhatsApp. The current API returns simple products with one image and one size each: 200g blends, 500g raw jars, and the 4 × 30g tasting set. Additional sizes or gallery photographs have not been invented.

The serving and comparison text is original editorial guidance, not a tested recipe series, medical advice or a nutrition-performance claim. Country-inspired guides offer optional meal ideas, without assigning tastes by nationality or changing product origin.

Food guidance references:

- CDC, honey and infant feeding: https://www.cdc.gov/infant-toddler-nutrition/foods-and-drinks/foods-and-drinks-to-avoid-or-limit.html
- American Diabetes Association, types of carbohydrates and nutrition-label context: https://diabetes.org/food-nutrition/understanding-carbs/types-carbohydrates

Technical structured data references:

- https://developers.google.com/search/docs/appearance/structured-data/product-snippet
- https://developers.google.com/search/docs/appearance/structured-data/breadcrumb
- https://schema.org/FAQPage

Product Offer prices now match the verified visible AED prices for the listed size; no stock assertion, rating or review is fabricated to satisfy search-feature requirements. Visible FAQs are represented semantically; no particular Google FAQ appearance is promised. The site still needs publication before external crawlers can inspect these local pages.

The current audit covers 47 generated pages. Its counts describe main HTML content, including related links and alternate carousel content, rather than just the active first viewport. See `content-audit.json` for page-by-page detail.
