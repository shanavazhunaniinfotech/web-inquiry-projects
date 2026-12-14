# Eldest Daughter Matcha: Shopify product page (PDP) build guide

Give this file and `eldest-daughter-matcha-product-page.html` to the developer (or Claude desktop) building the store.

- **Source of truth:** `eldest-daughter-matcha-product-page.html`. It is one self-contained file with all CSS and JS inline. Open it in a browser.
- **See other products:** add `?p=` to the file URL: `ceremonial`, `latte`, `kit`, `crewneck`, `whisk`, `bowl` (sold out), `holder`, `scoop`.
- **Live copy:** https://web-projects-final.vercel.app/eldest-daughter-matcha/product/?p=ceremonial
- **Goal:** build **one product template** (`templates/product.json`) that every product uses, matching this design. The client edits everything in the theme editor and in the product admin.
- Read `SHOPIFY-HOMEPAGE-BUILD-GUIDE.md` first. It has the client rules, design tokens, fonts, header, footer and cart drawer. **The PDP reuses all of them.** This file only covers what is new on the product page.

---

## 1. Rules (same as the homepage)

1.. Keep the theme **unpublished** until the client approves.
2.. Everything must be editable in the theme editor or the product admin (metafields). No hard-coded product text in Liquid.
3.. Every section and block can be hidden.
4.. **No paid apps.** Free only: Judge.me (reviews), a free back-in-stock app, Shopify Subscriptions (Subscribe & Save), and Shopify Bundles if needed.
5.. Match the HTML design. All font sizes are even px, body line-height is 1.3, and on mobile no text is bigger than the H2.
6.. Simple code. No build step.

---

## 2. How the mockup maps to Shopify

In the HTML, `pdp.js` has a `PRODUCTS` object with one entry per product (description, highlights, options, gallery, bundle items, related items). **In Shopify this becomes real product data:**

| Mockup (`PRODUCTS` in pdp.js) | Shopify |
| --- | --- |
| `name`, price, compare price | Product title, variant price, variant compare-at price |
| `options` (Cultivar, Size, Colour) | Product options and variants |
| `gallery` | Product media (images, and video later). Assign an image to each variant so the gallery jumps to it when a variant is picked. |
| `eyebrow` | Metafield `custom.eyebrow` (single line) |
| `desc` | Product description (short intro), or metafield `custom.short_description` |
| `highlights` | Metafield `custom.highlights` (list of single line text) |
| `details` | Metafield `custom.details` (rich text) |
| `stock` note | Built from `variant.inventory_quantity` (low-stock threshold is a section setting), or metafield `custom.restock_note` when sold out |
| `badge` | Metafield `custom.badge` (single line) |
| `subscribe` | Selling plan groups from **Shopify Subscriptions** |
| `flavour` (cultivar bars, region, notes, best for) | Metafields on the product (or on a **Cultivar metaobject**, see section 6) |
| `fbt` (bundle items) | Metafield `custom.bundle_products` (list of products) |
| `related` | Shopify **product recommendations** (`recommendations.products`), or metafield `custom.related_products` |
| `unit` (price per gram) | Use `variant.unit_price` (set the unit price in the product admin), or calculate it from a `custom.grams` variant metafield |

The cart and side drawer come from the theme (see the homepage guide, section 5). Add to cart uses AJAX `/cart/add.js`, then opens the drawer.

---

## 3. Theme files

```
sections/
  edm-product-main.liquid        breadcrumb + gallery + buy box (blocks below)
  edm-usp-strip.liquid           4 reasons strip
  edm-flavour-profile.liquid     cultivar taste bars (matcha only)
  edm-bundle.liquid              "Better together" bundle
  edm-how-to.liquid              (re-use the homepage section)
  edm-compare.liquid             (re-use the homepage section)
  edm-product-reviews.liquid     Judge.me widget, styled
  edm-faq.liquid                 (re-use the homepage section)
  edm-related.liquid             "You may also like"
  edm-sticky-atc.liquid          sticky add to cart bar
snippets/
  edm-product-card.liquid        (re-use from the homepage)
assets/
  edm-pdp.css                    copy from the "Product page styles" <style> block
  edm-pdp.js                     gallery, variant picker, plans, sticky bar, accordion, bundle, countdown
templates/
  product.json                   sections in the order of section 4
```

Use only one product template for all products. Sections that do not apply hide themselves automatically (for example, Flavour profile hides if the product has no cultivar data, and Bundle hides if `custom.bundle_products` is empty or the product is sold out).

---

## 4. Sections, in order

### 4.1 Breadcrumb
Home / {collection title} / {product title}. Use `collection` if present, otherwise the product's first collection. Text is 12px uppercase and muted.

### 4.2 Main product section (`edm-product-main`)
Two columns: gallery (about 55%) and buy box (about 45%), 56px gap. The **gallery is sticky** on desktop (`top: 96px`) while the buy box scrolls.

**Gallery**
- Desktop: vertical thumbnails (84×104px) on the left, main image (4:5, 14px radius) on the right. The prev/next arrows show on hover. Badge pill at the top left.
- Mobile (≤900px): full-width swipe slider (scroll-snap), no thumbnails, and animated dots (the active dot is a 20px pill).
- Changing a variant jumps to that variant's featured image.

**Buy box blocks** (each one is a block, so she can reorder or hide them):
1.. `eyebrow`: from `custom.eyebrow` (pill style, the same as the site).
2.. `title`: H1, Instrument Serif 56px (44px at ≤1100px, 30px on mobile).
3.. `rating`: Judge.me stars and count, linking to `#reviews`.
4.. `price`: price (serif 40px), compare-at price struck through, and a "Save X%" pill when on sale. Below it, the **price per gram** line (unit price). For 100g, also show "X% less per gram than 30g".
5.. `description`: short intro text.
6.. `highlights`: checklist with forest-green tick circles, from `custom.highlights`.
7.. `variant_picker`, with three styles depending on the option name:
   -> **Cultivar:** 3 cards in a row, each with a colour dot, name and short note (from the cultivar data).
   -> **Size:** pills with a note under each one ("~10 bowls", "~33 bowls · Best value"). Notes come from a variant metafield `custom.option_note`.
   -> **Colour:** round swatches (38px with a ring on the selected one). The colour hex comes from Shopify's swatch settings or a metafield.
   -> Selected state: ink border plus a 1px inner ring, white background. The URL updates with `?variant=`.
8.. `purchase_options` (only if the product has selling plans): two radio cards:
   -> One-time purchase, with its price.
   -> Subscribe & save 10%, with a "Most popular" tag, a frequency select (30 / 45 / 60 days from the selling plans), "skip or cancel anytime", and the struck-through price next to the new price.
9.. `stock`: a pulsing dot. Low stock is burgundy ("Low stock: only 9 left"). In stock is forest ("In stock, ships in 24h").
10.. `buy_buttons`: a quantity stepper (pill, 58px tall) and **Add to cart · $price** (the price updates with variant, plan and quantity). When sold out, replace them with a full-width **"Notify me when it's back"** button (free back-in-stock app).
11.. `shipping_info` box:
   -> "Order within **Xh Ym** and it ships today" (cut-off time is a setting, default 2pm; on weekends it says "ships Monday").
   -> "Free local pickup in Sarasota, ready same day" (text setting).
   -> Free shipping progress bar for this item: "Add $X more for free US shipping" (threshold setting, default $75).
12.. `trust_badges`: 3 tiles (icon and text): 30-day taste promise, Secure checkout, Lab tested, no fillers. Each tile is a block with an icon select and text.
13.. `accordion`: Details (`custom.details`), How to prepare, Shipping & returns. Each row is a block (title and rich text, or a page picker). **Smooth open and close, one open at a time**, with "+" rotating to "×".

### 4.3 USP strip (`edm-usp-strip`)
Forest background, 4 columns (2 on tablet and mobile). Blocks: number, title and text. Defaults: Single cultivar, First harvest, Stone-milled, Lab tested.

### 4.4 Flavour profile (`edm-flavour-profile`), matcha only
- Image left (with a region tag pill), text right.
- Tasting notes in serif 28px, then 3 bars: **Umami / Sweetness / Vegetal** (0–100 values), drawn with a forest-to-jade gradient.
- A facts grid of 4 cells: Region, Harvest, Best for, Caffeine.
- The values **change when the cultivar changes** (Okumidori, Saemidori, Asahi have different values).
- All values are **placeholders** until the client confirms them.

### 4.5 Better together bundle (`edm-bundle`)
- This product plus 2 others (from `custom.bundle_products`). Each one has a checkbox (this product is always ticked), image, name and price, with "+" between them.
- On the right: bundle total, the old total struck through, "Save 10% when you add all three", and an **"Add selected to cart"** button (one `/cart/add.js` call with an `items` array).
- For a real 10% saving, create an **automatic discount** in Shopify (free), for example "Buy matcha + whisk + scoop, get 10% off". Or use Shopify Bundles. The section only shows the price; the discount does the real work.

### 4.6 How to matcha and 4.7 Comparison table
Re-use the homepage sections (see the homepage guide). Keep the client's figures: **3–4g, 70ml at 140°F (60°C), whisk 60 seconds.**

### 4.8 Reviews (`edm-product-reviews`), with `id="reviews"`
- Left: a sticky summary card with the score (serif 52px), stars, review count, a **5-to-1 star breakdown with bars**, and "97% would recommend".
- Right: review cards (stars, date, title, text, optional customer photo, name, and a "✓ Verified buyer" tag).
- "Write a review" and "Show more reviews" buttons.
- Use **Judge.me (free)** and style its widget to match, or use Judge.me's data in your own markup. All reviews in the mockup are **placeholders**.

### 4.9 FAQ
Re-use the homepage FAQ section (smooth, one open at a time). Product-specific questions can come from a metafield `custom.faq` (list of metaobjects) with general questions as a fallback.

### 4.10 You may also like (`edm-related`)
4 product cards (2 on mobile), each with a full-width Add to cart button. Use `recommendations.products` (Shopify's free product recommendations) so it fills automatically.

### 4.11 Sticky add to cart (`edm-sticky-atc`)
- A fixed bar at the bottom on **desktop and mobile**. It slides up when the main Add to cart button scrolls out of view, and hides again when the footer is reached.
- Shows: a thumbnail, product name, selected variant and plan ("Okumidori · 30g · One-time"), the price (hidden on mobile), and an **Add to cart** button that adds the same variant, plan and quantity as the main form.
- On sold-out products the button says "Notify me".
- Remove the theme's own sticky bar if it has one, so there is only one.

---

## 5. SEO

- One H1 (the product title).
- Add `Product` JSON-LD (the mockup adds it with JS; in Shopify, output it in Liquid with price, availability and the Judge.me rating).
- Image `alt` text comes from the product media alt.
- The page `<title>` and meta description use the product SEO fields.

---

## 6. Cultivar data (recommended setup)

Create a **metaobject** called `Cultivar` with these fields: name, colour (hex), short note, region, tasting notes, best for, umami (0–100), sweetness (0–100), vegetal (0–100), and region image. Link each value of the "Cultivar" option to its metaobject (or use a variant metafield `custom.cultivar` → metaobject). Then the cultivar cards in the buy box, the flavour profile section and the homepage "Meet the cultivars" section all read from **one place**, so she only edits it once.

Current placeholder data (in `CULT` in the HTML script):

| Cultivar | Region | Notes | Umami / Sweet / Vegetal |
| --- | --- | --- | --- |
| Okumidori | Uji, Kyoto | Creamy, nutty, deep umami | 90 / 65 / 35 |
| Saemidori | Kagoshima | Vivid jade, sweet, gently floral | 70 / 90 / 55 |
| Asahi | Uji, Kyoto · Reserve | Rare, mellow, naturally sweet | 80 / 85 / 25 |

---

## 7. Placeholders (never present as real)

The reviews, rating numbers, star breakdown, "97% would recommend", review counts, stock counts, "Back in March", cultivar flavour data, all prices, and all photos (Unsplash). List them for the client at handover.

---

## 8. Done checklist for the product page

- [ ] One template works for every product (test matcha, latte, kit, crewneck, an accessory, and a sold-out product)
- [ ] Looks the same as the HTML at 1440, 1024, 768, 375 and 320px wide; no sideways scrolling
- [ ] Variant picker updates the price, per-gram price, image, stock, URL and sticky bar
- [ ] Subscribe & Save adds the right selling plan; the frequency select works
- [ ] Quantity, main Add to cart and sticky Add to cart all add the same thing and open the cart drawer
- [ ] Sold-out products show "Notify me" (back-in-stock app) everywhere, and the bundle is hidden
- [ ] Ships-today countdown and free-shipping bar work
- [ ] Accordions are smooth, one open at a time
- [ ] The bundle adds all ticked items in one request, and the 10% automatic discount applies at checkout
- [ ] Judge.me reviews show, and the stars link to `#reviews`
- [ ] Related products fill automatically
- [ ] Everything is editable in the theme editor or product metafields, and every section can be hidden
- [ ] Tested on a real or BrowserStack iPhone (Safari)
- [ ] Theme is still **unpublished**. Send the client the preview link.
