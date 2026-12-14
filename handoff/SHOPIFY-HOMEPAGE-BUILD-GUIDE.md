# Eldest Daughter Matcha: Shopify homepage build guide

Give this file and `eldest-daughter-matcha-homepage.html` to the developer (or Claude desktop) who builds the store.

- **Source of truth:** `eldest-daughter-matcha-homepage.html`. It is one self-contained file: all CSS and JS are inline. Open it in a browser to see the approved design. The live copy is at https://web-projects-final.vercel.app/eldest-daughter-matcha/
- **Goal:** rebuild this homepage inside the client's own Shopify store, so it looks the same and the client can edit everything herself in the theme editor.
- **Milestone 1:** homepage only. The other pages, collections and products come after.

---

## 1. Client and rules (read first)

| Item | Detail |
| --- | --- |
| Client | Nichole Tudor, Eldest Daughter Matcha (Sarasota, Florida) |
| Brand | Premium Japanese single-cultivar matcha. Editorial, confident, slightly cheeky. Not "self-care". |
| Store | Her existing Shopify account (we need the store link or staff access with full admin) |
| Theme | A free Shopify theme (**Horizon** if available, otherwise **Dawn**) plus custom sections |

**Hard rules:**
1.. Keep the store **unpublished** until she approves. Work on a duplicate theme and never click Publish.
2.. Everything must be **editable in the theme editor**: text, images, links, colours where sensible, products and prices.
3.. Every section and every block needs a **show/hide** option. Use Shopify's built-in hide toggle, plus an "Enable" checkbox for custom parts.
4.. **No paid apps.** Free apps only: Judge.me (free plan), a free back-in-stock app, Shopify Subscriptions, and Flodesk.
5.. Do not change the design. Match the HTML file.
6.. Keep the code simple, with no build tools, so she never needs a developer for small changes.

---

## 2. Design tokens

Put these in the theme settings (colour schemes and typography) or in one `assets/edm-base.css` file loaded in `layout/theme.liquid`.

```css
:root {
  --burgundy: #5A1828;   --burgundy-ink: #3D0F1B;
  --forest: #173B35;     --forest-2: #1F4B44;   --forest-ink: #0E2723;
  --ivory: #F4EDE1;      --ivory-2: #EAE0CE;    --paper: #FAF6EE;
  --ink: #1C1517;        --muted: #6E6260;      --line: rgba(28,21,23,.14);
  --jade: #93AE5B;       --jade-light: #C9D9A0;
  --serif: "Instrument Serif", Georgia, serif;
  --sans: "Archivo", "Helvetica Neue", Arial, sans-serif;
  --pad: 60px;           /* section top and bottom padding; 50px below 900px */
  --wrap: 1320px;        /* container max width, 40px side padding (20px on mobile) */
  --radius: 4px;
  --ease: cubic-bezier(.2,.7,.1,1);
}
```

**Fonts:** Google Fonts, the same as the mockup (the client asked for this):
`https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..125,300..900&family=Instrument+Serif:ital@0;1&display=swap`
Both are free Google Fonts, so they are fine to self-host or link.

**Type rules (agreed in review):**
- All font sizes are **even, whole px** (10, 12, 14, 16, 18 …). No 13.5px or 15px.
- Body and small text: `line-height: 1.3`.
- H2: Archivo 800, `font-stretch: 112%`, uppercase, `clamp(32px, 4vw, 56px)`. The italic word inside uses Instrument Serif in normal case (`<em>`).
- H1 (hero only): one `<h1>` tag with no span per word: `Matcha, <em>with</em><br>standards.`
- On mobile, **no text may be bigger than the H2** (card titles, prices, stats, review score are all capped at 30–32px).
- **Eyebrow** (small label above headings): one pill style everywhere, with a 6px dot, a 1px border and 12px uppercase text (10px on phones). On dark sections use the ivory variant.

**Buttons:** pill shape. On hover, a "liquid" fill rises from the bottom (the `.btn::before` rule in the HTML). Burgundy buttons fill forest, ivory buttons fill jade, ghost buttons fill ink. Copy this CSS exactly.

---

## 3. Theme structure

```
assets/
  edm-base.css          tokens, type, buttons, eyebrow, helpers
  edm-home.css          homepage section styles (copy from the HTML <style>)
  edm-home.js           quiz, merch picker, reviews slider, FAQ accordion, marquee
sections/
  edm-announcement.liquid
  edm-header.liquid            (or restyle the theme header; see 4.2)
  edm-hero.liquid
  edm-marquee.liquid
  edm-featured-products.liquid
  edm-cultivars.liquid
  edm-our-why.liquid
  edm-categories.liquid
  edm-ritual-kit.liquid
  edm-how-to.liquid
  edm-quiz.liquid
  edm-merch.liquid
  edm-reviews.liquid
  edm-compare.liquid
  edm-instagram.liquid
  edm-journal.liquid
  edm-newsletter.liquid
  edm-faq.liquid
  edm-footer.liquid            (or restyle the theme footer)
snippets/
  edm-tin.liquid               SVG tin illustration (optional, see section 6)
  edm-product-card.liquid
templates/
  index.json                   the sections in the order below
```

Prefix everything with `edm-` so it never clashes with theme updates.

---

## 4. Sections, in order

For each section: what it shows, its **settings** and **blocks** (what she can edit), and notes. Class names refer to the HTML file.

### 4.1 Announcement bar (`.announce`)
- Rotating messages that slide up every 4.2s.
- **Blocks:** `message` (richtext, so the "Claim it" link works). Defaults:
  1.. Free US shipping over $75 · Ships in 24 hours
  2.. Free local pickup in Sarasota, ready same day
  3.. New here? Take 10% off your first tin. Claim it
- Text and link sit on one line (flex, gap 6px). On phones the bar is 46px tall.

### 4.2 Header (`.header`)
- **Layout (changed in review):** logo on the **left**, menu in the **centre**, actions on the **right**. Below 980px: menu icon on the left, logo in the centre, search and cart on the right.
- Menu: Shop (mega menu), Cultivars, How to Matcha, Our Why, Journal. Use a Shopify **navigation menu** setting (`link_list`), so she edits links in Online Store → Navigation.
- Mega menu under "Shop": 3 columns (Matcha, Accessories, Merchandise) plus a feature image card ("The Ritual Kit, save $24"). Settings: feature image, title, text and link.
- Right side: a burgundy "Find your cultivar" pill button with a sparkle icon (links to the quiz), then search, account and cart icons (40px circles, soft burgundy hover). The cart count badge has a 2px ivory ring.
- Responsive: hide "Find your cultivar" at ≤1240px and "Journal" at ≤1100px; switch to the mobile drawer at ≤980px.
- Mobile drawer: the same links in large serif text, plus "Find your cultivar →" and **"Log in / Create account"** (link to `routes.account_url`).
- Logo: link to `routes.root_url` (the home page, not `#top`). Use an image picker setting with the text logo as a fallback.
- Sticky, with a blurred ivory background.

### 4.3 Hero (`.hero`)
- Two columns **inside the container** (the image must not go past the page edge). The image has rounded corners (14px).
- **Settings:** eyebrow, heading (richtext, so `<em>` works), sub text, button 1 (label and link: "Shop the Cultivars"), button 2 (label and link: "Trust the eldest daughter →"), image, spinning badge text ("FIRST HARVEST · SHADE-GROWN · STONE-MILLED · ") with the 茶 character, and a **featured product** (product picker) for the glass card.
- **Blocks:** `proof` pills (icon select: star / truck / shield, plus text). Defaults: "4.9 from 1,200+ tins", "Ships in 24h", "30-day taste promise".
- Glass product card: product image, "Bestseller" tag, title, variant and price, and an **Add** button (AJAX add to cart, which opens the cart drawer).
- Mobile: buttons sit side by side on tablet (≤990px) and stack at ≤600px. The image is 520px tall (420px at ≤600px). Hero copy top padding is 24px.
- Placeholder: "4.9 from 1,200+" is **not real**. Mark it for her to change, or connect it to Judge.me.

### 4.4 Quality marquee (`.marquee`)
- Burgundy strip with serif text scrolling forever.
- **Blocks:** `item` (text). Defaults: Single-origin Japan, First-harvest leaves, Shade-grown 21+ days, Granite stone-milled, Third-party lab tested, No sugar, no fillers.
- **Seamless loop:** render the list twice and use `margin-right` on each item (not flex `gap`), then animate `translateX(-50%)`. Otherwise you see a gap before the loop restarts.

### 4.5 Bestsellers grid (`.featured`): "Excellent taste, in stock"
- **Settings:** eyebrow, heading, collection (or a product list), "Shop all" button label and link.
- Filter tabs: All / Matcha / Accessories / Merch. Filter by product **type** or **tag** (`matcha`, `tools`, `merch`). The tabs are `width: max-content` on mobile.
- Grid: 4 columns, **3 at ≤1040px**, 2 at ≤767px.
- Product card (`snippets/edm-product-card.liquid`):
  - Media (4:5). Clicking the image or the title goes to the **product page**.
  - Badge pill top left (from a product tag or metafield: Bestseller, New harvest, Save $24, Limited, Sold out).
  - **Stock pill on the image, top right:** "Low stock: 9 left" when inventory is under a threshold setting; "Back in March" (metafield text) when sold out.
  - Quick add button slides up on desktop hover and is always shown on mobile. On phones, show only "Add to cart" (hide "· $price").
  - Title 28px (20px on mobile), price, short note (metafield `custom.card_note`), and rating stars (Judge.me badge).
  - Ceremonial matcha card only: cultivar chips (Okumidori / Saemidori / Asahi), size chips (30g / 100g), and a **Subscribe & save 10%** checkbox (selling plan from Shopify Subscriptions). Chips switch the variant and update the price live.
  - Sold-out product: grey media, and a "Notify me when back" button that opens the free back-in-stock app form.
  - Crewneck: the button says "Choose colour & size" and links to the merch section or product page.
  - **No hover animation on touch screens.** Wrap hover effects in `@media (hover: hover) and (min-width: 901px)`.
- "Shop all matcha & accessories →" is a **ghost button**, not a text link.

### 4.6 Meet the cultivars (`.cultivars`): custom section
- Section background is `--paper` (lighter). The third card is white.
- **Settings:** eyebrow, heading ("Not all matcha" + line break + *tastes the same.*), intro text, footer text with a quiz link.
- **Blocks:** `cultivar` (max 3–4), each with:
  - product (picker, for the Add button and price)
  - colour style (burgundy / forest / ivory)
  - number and region text ("No. 01 · Uji, Kyoto")
  - name
  - tasting notes
  - umami %, sweetness %, vegetal % (range 0–100 sliders, which draw the flavour bars)
  - "best for" text
  - button label ("Add 30g")
- Desktop: 3 columns. ≤900px: horizontal swipe row, each card 78% wide, tin image 120px tall, name 30px. No hover lift on mobile.
- Placeholder: the regions, tasting notes and bar values are **placeholders**. She must confirm them.

### 4.7 Our Why (`.intro`)
- Image left, text right. The heading uses the **standard H2 style** (changed in review so all headings match).
- **Settings:** image (she will send her own photo), caption, eyebrow, heading, richtext body, button label and link ("Read our story →", burgundy button, links to the About page).
- **Blocks:** `stat` (number and label). The numbers count up on scroll. Placeholders: 3 / 21 / 2. Mark them as placeholders.
- Mobile: the image is square (1:1).

### 4.8 Shop by category (`.cats`)
- **Blocks:** `category` (image, number, title, description, link). Defaults: Matcha, Accessories, Merchandise.
- The title is an `<h3>` (SEO).
- Desktop hover (≥991px): at first only the number and title show; on hover the description and arrow slide up from the bottom. On mobile everything shows.
- **No colour blend or overlay** on the merch image. Only the dark gradient at the bottom for text contrast.

### 4.9 Ritual Kit (`.kit`)
- Forest background. Image left with a round burgundy **"Save $24" badge that is straight (not rotated)** and on one line.
- **Settings:** product (the kit bundle), eyebrow, heading ("Consider yourself *spoiled.*"), lede, compare price and price (pull from the product), "You save 17%" pill (calculate from the compare price), button label, and a small note.
- **Blocks:** `line` (item name and price) for the list. Prices are fully opaque and bold.
- Build the kit as a normal product with `compare_at_price` (or use Shopify Bundles, which is free).

### 4.10 How to Matcha (`.ritual`)
- **Settings:** eyebrow, heading, link ("Watch the full guide" → How to Matcha page).
- **Blocks:** `step` (number, icon: sift / pour / whisk / sip or an image upload, title, text). The client's figures must stay:
  - Sift **3–4g** (3–4 bamboo scoops)
  - Pour 70ml at **140°F (60°C)**
  - Whisk **60 seconds**
  - Sip
- "Tools used in this guide" row: a product list setting, where each chip is a one-tap add to cart.
- Mobile: steps stay **2 per row**. The tools chips wrap 2 per row.

### 4.11 Cultivar quiz (`.quiz`): custom section, no app
- Burgundy section with a big faint 抹茶 in the background. Ivory quiz card on the right.
- 3 questions, then one recommended product with an Add to cart button and "Start over".
- **Back button** at the top left of the card (hidden on question 1).
- Build it with blocks:
  - `question` block: question text plus 3 answers (each with a short answer key).
  - `result` block: product picker, heading, "why" text, plus **rules** (for example "if Q1 = latte → Daily Latte Grade"). Keep the rules simple: the first matching result wins, and one result is the default.
  - The current logic is in `decide()` in the HTML script. Copy it.
- No email gate.

### 4.12 Crewneck spotlight (`.merch`)
- **Settings:** product (crewneck), eyebrow, heading, text.
- Real variant pickers: colour swatches (Burgundy / Forest / Ivory) and sizes XS–XL. The stock note ("Only 6 left in M") comes from the variant inventory. The size guide opens a drawer or page.
- When a colour is picked, swap to **that variant's image**. Do not use a colour blend or overlay (removed in review).
- On mobile the gap under the heading is 12px.

### 4.13 Reviews (`.reviews`): "The group chat approves."
- **Slider on all screens:** 4 cards on desktop, **3 at ≤1040px, 2 at ≤990px, 1 at ≤600px**. Prev/next arrow buttons sit by the score. Use scroll-snap with the JS in the HTML (`revStep`).
- Each card: a small round **image** (reviewer or product photo), stars, title, text, and footer (name · Verified buyer · product).
- Use **Judge.me (free)** for real reviews. Either use the Judge.me carousel widget styled to match, or keep this section as blocks she fills in by hand at launch.
- Score text and stars: 16–18px. Footer text: 14px.
- Placeholder: all reviews and "4.9 / 1,284 reviews" are **placeholders, not real**. Do not publish them as real.

### 4.14 Comparison table (`.compare`)
- **Blocks:** `row` (label, our value, café value). The headers are settings.
- Keep spacing tight (the review asked for less empty space).

### 4.15 Instagram (`.insta`): "Good taste, spotted."
- **Blocks:** `tile` (image and link), 6 tiles. Or use a free Instagram feed app if she prefers.
- The "Follow on Instagram" button is vertically centred with the heading. On mobile the gap is 16px.

### 4.16 Journal (`.journal`): "Required reading."
- Shows the **latest 3 articles** from her blog (setting: blog picker, post count 3). Shows image, tag and read time (metafield or tag), title, excerpt, and "Read the post →".
- "Read the journal" links to the blog page. Mobile: swipe row.

### 4.17 Email signup (`.join`)
- "10% off your" + line break + *first tin.* ("first tin" never breaks across lines).
- Connect to **Flodesk** (embed her Flodesk form, or use the Shopify customer form and sync it). Settings: heading, text, button label, small print.

### 4.18 FAQ (`.faq`)
- **Blocks:** `question` (question and richtext answer).
- **Smooth open and close, and only one open at a time** (see the FAQ accordion JS in the HTML: it animates the height of `.faq__a`). The first item is open by default.
- Answer text is 18px. The "+" turns into "×" when open.
- Add `id="faq"` so footer links can jump to it.

### 4.19 Footer (`.footer`)
- Columns: brand (logo, text, social icons), Shop, Learn, Help. Each column is a **navigation menu** setting.
- Help links go to real pages: Contact, Shipping & Returns, FAQs, Privacy Policy, Terms (Shopify policy pages: `shop.privacy_policy.url` and similar). **No dead links.**
- Social icons: proper **Bootstrap Icons** SVGs for Instagram, TikTok and Pinterest (already in the HTML). Each URL is a setting.
- Payment icons: use Shopify's `shop.enabled_payment_types` loop with `payment_type_svg_tag`.
- Big faint "長女 matcha" text at the bottom: stays **inside the container**, `font-size: min(15vw, 200px)`, 40px bottom padding.
- Text sizes: links 16px, bottom row 14px.

---

## 5. Cart drawer (replace or restyle the theme drawer)

What was **agreed in review**:
- Header: "Your Bag (n)" and a close button.
- **Free-shipping progress bar** at $75 (make the threshold a setting): "You're $X away from free shipping", or "You've unlocked free shipping". The bar uses a forest-to-jade gradient.
- Line items with tight spacing (12px), a quantity stepper, Remove, and the compare price struck through.
- **Upsells:** "Add $X more for free shipping" / "Complete your set". Use a product list setting, and hide items that are already in the cart.
- Footer: Subtotal, "You're saving" line, then **two buttons only: "View cart" and "Checkout securely"**, plus the small "Secure checkout · 30-day taste promise" line.
- **Removed in review (do not add back):** the delivery choice (ship or pickup) radios, the gift wrap checkbox, the taxes line, and the Shop Pay / Apple Pay / Google Pay buttons in the drawer. (Local pickup and express pay still work at Shopify checkout.)
- Opens on every add to cart (AJAX `/cart/add.js`, then re-render with the Section Rendering API).

**Removed from the whole site:** the sticky mobile "Add to cart" bar on the homepage, and the "Why this layout?" notes button and drawer. Those were only for the pitch.

---

## 6. Product images and tins

The mockup draws matcha tins with an SVG (the `tin()` function in the script). In Shopify, **use real product photos** from the product media. Only keep the SVG tin (`snippets/edm-tin.liquid`) as a fallback when a product has no image yet.

**Old iPhone Safari fix (bug in review):** images in fixed-ratio boxes must size by **width**, not `height: %`. Add the `@supports not (aspect-ratio: 1/1)` fallback block from the HTML so cards and category tiles never collapse or blow up on older iPhones.

---

## 7. Products, collections and data to set up

**Collections:** Matcha · Matcha Accessories · Merchandise

| Product | Variants | Placeholder price |
| --- | --- | --- |
| Ceremonial Matcha | Cultivar (Okumidori / Saemidori / Asahi) × Size (30g / 100g) | $38–$124 |
| Daily Latte Grade | 30g / 100g | $26 / $64 |
| The Eldest Crewneck | Colour (Burgundy / Forest / Ivory) × Size (XS–XL) | $78 |
| The Ritual Kit | — (compare at $142) | $118 |
| Bamboo Whisk | — | $28 |
| Matcha Bowl | — (**sold out**, back-in-stock on) | $46 |
| Whisk Holder | — | $18 |
| Bamboo Scoop | — | $12 |

**Suggested metafields:** `custom.card_note` (single line), `custom.badge` (single line), `custom.restock_note` (single line), `custom.region`, `custom.tasting_notes`, `custom.umami`, `custom.sweetness`, `custom.vegetal` (integers 0–100), and `custom.best_for`.

**Apps (all free):** Judge.me, a free back-in-stock app, Shopify Subscriptions (Subscribe & Save 10%), and Flodesk.

---

## 8. Placeholders (never present as real)

The reviews, "4.9 from 1,200+ tins", "1,284 reviews", the stats 3 / 21 / 2, the cultivar regions, tasting notes and flavour bars, all prices, the stock numbers, "Back in March", and all photos (Unsplash). Leave each one easy for her to replace, and list them for her at handover.

---

## 9. Done checklist for the homepage

- [ ] Looks the same as the HTML file at 1440, 1024, 768, 375 and 320px wide
- [ ] No sideways scrolling on any screen (test 320px)
- [ ] Every text, image, link and product is editable in the theme editor
- [ ] Every section and custom block can be hidden
- [ ] Add to cart works from: hero card, product grid, cultivar cards, kit, tools chips, quiz, crewneck, and upsells
- [ ] The cart drawer free-shipping bar updates live
- [ ] Sold-out product shows "Notify me" (back-in-stock app)
- [ ] Subscribe & Save option adds the selling plan
- [ ] FAQ: smooth, one open at a time
- [ ] Reviews slider arrows work, and the cards per view match section 4.13
- [ ] Quiz back button and result Add to cart work
- [ ] Footer has no dead links
- [ ] One H1 on the page; no text bigger than the H2 on mobile; all font sizes even px
- [ ] Tested on a real or BrowserStack iPhone (Safari)
- [ ] Theme is still **unpublished**. Send her the preview link and ask for approval.
