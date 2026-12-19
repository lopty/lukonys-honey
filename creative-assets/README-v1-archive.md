# Lukonys Honey campaign imagery

Created with the **built-in `image_gen` tool**, using the actual Broliu Medus product photographs supplied by the existing Lukonys Honey site as identity references. No CLI/API fallback was used. The original catalogue photography remains unchanged. These are generated campaign scenes, not customer photographs or filmed testimonials.

## Saved files

Full-resolution generated originals, in this folder:

- `honey-campaign-banner-v1.png`
- `raspberry-breakfast-campaign-v1.png`
- `ginger-lemon-tea-campaign-v1.png`

Web-optimised copies:

- `../public/images/honey-campaign-banner-v1.webp`
- `../public/images/raspberry-breakfast-campaign-v1.webp`
- `../public/images/ginger-lemon-tea-campaign-v1.webp`

Additional portrait crops use the collection campaign and the original gift-set photograph:

- `../public/images/honey-tasting-story-v1.webp`
- `../public/images/honey-gift-story-v1.webp`

**Archived exports, not used by the current site:** the five MP4s in `../public/media/` are silent edited motion from still photographs: slow camera moves and three shot changes for each portrait story. They are not live-action footage or generated moving hands/pouring actions. The landscape banner is ten seconds; each portrait story is twelve seconds, encoded as H.264 at 24 fps. Files are about 0.85–1.1 MB each. `render-reels.mjs` recreates the edits locally with FFmpeg; it does not make AI generation requests.

## Final prompt set

### 1. Landscape campaign banner

Use case: ads-marketing. Asset: premium landscape ecommerce hero campaign photograph for Lukonys Honey, approximately 16:9. Input 1 is the exact Summer Blossom 500g jar; input 2 is the exact raspberry 200g jar; input 3 is the exact ginger-lemon 200g jar. These are product identity references: preserve the recognizable real BROLIU MEDUS cream labels, black lids, label colours, jar proportions and printed lettering as closely as possible. Create an art-directed but entirely photorealistic food brand campaign on a white kitchen table with soft warm morning window light. Composition is wide with the jars grouped in the RIGHT HALF, clear clean near-white negative space across the LEFT 45 percent for HTML headline and buttons. Arrange summer blossom slightly behind raspberry and ginger-lemon, with a restrained scatter of fresh raspberries, two lemon slices, a small honey dipper with real glistening honey and an ivory linen napkin. Feminine, fresh, appetizing, contemporary premium supermarket campaign; natural material detail, gentle real shadows, realistic scale and food texture. The image should work as a website banner and a source frame for a slow camera-moving social ad. No graphic text or headlines, no floating objects, no fake trust stamps or icons, no invented products, no extra logo, no dreamy AI sparkles. All label typography belongs only to the original jars. Do not render any interface. Keep all three products fully within the frame with generous edges.

### 2. Raspberry breakfast portrait

Use case: ads-marketing. Asset: portrait 9:16 campaign photograph to be used in an Instagram-Reel-style shoppable story on Lukonys Honey. The input is the exact real raspberry honey jar and is a product identity reference, not a design to reinvent. Preserve its real cream/red BROLIU MEDUS label, black lid, distinctive proportions and printed lettering. Create a photorealistic premium morning food editorial: this same jar sits beside a small ivory bowl of thick plain yogurt with a modest raspberry-honey swirl and a few real fresh raspberries on a bright white stone breakfast counter. A spoon with a little thick berry-honey blend rests on the bowl; natural linen at one side, close tactile food detail, soft feminine morning window light, warm white and raspberry accents, appetizing honest food styling. The jar's original front label is unobscured and recognizable in the middle third. Leave the top 18 percent airy and the bottom 15 percent visually quiet for HTML story captions and an actual shop link. A real camera-shot look, slight natural depth of field. No people, no fake review graphics, no headline typography, no watermark, no extra brand logos or invented awards. Do not turn this pinkish thick raspberry blend into generic runny gold syrup. Retain the authentic package rather than create a new product.

### 3. Ginger and lemon portrait

Use case: ads-marketing. Asset: portrait 9:16 campaign photograph for an Instagram-Reel-style shoppable story on Lukonys Honey. Input is the exact real ginger and lemon honey jar, a product identity reference. Preserve its black lid, cream/yellow BROLIU MEDUS label, jar proportions and printed lettering; no replacement packaging. A sophisticated yet approachable photorealistic food campaign: this real jar on a pale ivory breakfast table near a simple clear cup of tea, a few fresh lemon slices and a small piece of ginger. A little honey on a teaspoon catches warm natural window light, tactile linen and soft realistic shadows, contemporary feminine wellness-store editorial, bright white overall with natural honey-gold and lemon colours. Product label fully visible and sharp in the middle third, top 18 percent uncluttered, bottom 15 percent quiet for website captions and product link. Warm close-up camera photography, not CGI or a graphic poster. No people, no medical or health claims, no overlaid text, no invented certifications, no fake social UI, no watermark, no extra logos. The existing label should remain recognizable and match the actual product.

## Integration and reference

The [Holland & Barrett homepage](https://www.hollandandbarrett.com/) was inspected for its campaign banner and shopping structure. The honey stories are a custom addition based on the requested reel feel; the reference was not claimed to contain an identical video feature. No reference-site images or footage were copied.

`campaigns.mjs` controls the three static banner campaigns; `stories.mjs` controls the four serving images and associated products. Visitors can open an image viewer, browse ideas and add the real product to their WhatsApp inquiry. There are no invented likes, ratings, customer quotes or view counts.

The website uses steady photographs with a horizontal banner carousel. There are no video elements or MP4 downloads. The earlier photo-motion exports and FFmpeg script are retained only as archived creative files. Carousel pause controls respect reduced-motion preferences, page visibility and open dialogs.
