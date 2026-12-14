# Social Tap app prototype: build guide

Clickable prototype of the brand and creator dashboards. Static HTML, sample data, no backend.
Shared files: `assets/app.css` (all components) and `assets/app.js` (shell + behaviour). **Do not edit them** when building a screen; if a page needs something extra, add a small `<style>` block in that page's `<head>` (prefix classes with the page name, e.g. `.pp-` for people). Reference page: `brand/overview.html` (copy its head and structure).

## Rules
- Neil's mock-ups are a guide, not a spec: keep **every** piece of content and feature they show, but lay it out better: clear hierarchy, generous spacing, fewer borders, consistent cards. It must look like the Social Tap website (Archivo italic uppercase headings, Hot Pink `#E31276`, logo pink `#FF9ED3` tags, black ink, Phosphor duotone icons).
- UK English, £ (never $). Dates like `20 Dec 2026`. No competitor or third-party product names as "benchmarks". AI tool names (OpenAI, Claude, Gemini, Runway, HeyGen, ElevenLabs, Canva, Midjourney, Google Veo) are fine where the mock-up shows them.
- Every menu item, button and link must do something: link to a real page in the app, open a modal (`data-open="id"`), switch a tab, or show a toast (`data-toast="Message"`). No `href="#"` dead ends.
- Relative paths only. Images: `../../img/<file>` from `brand/` or `creator/` pages, `../img/` from `app/` root pages.
- Mobile matters to the client: test at 375px. No sideways scroll. Wide tables go in `.tbl-wrap` (they scroll inside). Use `.g-*` grids, which collapse automatically.

## Page skeleton (dashboard pages)
```html
<body data-role="brand|creator" data-page="<file name without .html>">
<main class="content">
  <div class="page-head"><div><span class="eyebrow">…</span><h1 class="mt-8">Title <span class="pk">word</span></h1><p>Subtitle</p></div><div class="actions">buttons</div></div>
  …sections…
</main>
<script src="https://cdn.jsdelivr.net/npm/gsap@3.12.5/dist/gsap.min.js"></script>
<script src="../assets/app.js"></script>
</body>
```
app.js builds the sidebar, top bar (search, "All screens", Brand/Creator switch, bell, account) and the phone drawer around `.content`. `data-page` highlights the menu item.

Page files (fixed, the menu links to these):
- `app/index.html` (map of all screens), `app/login.html`, `app/join.html`
- `app/brand/`: overview, people, campaigns, campaign-new, collaborations, collaboration, messages, library, studio, analytics, payments, training, profile, settings, signup
- `app/creator/`: overview, opportunities, collaborations, collaboration, messages, library, studio, analytics, earnings, training, profile, settings, signup

## Components (see app.css for the full list)
- Buttons: `.btn` + `.btn-primary | .btn-dark | .btn-ghost | .btn-soft`, sizes `.btn-sm .btn-xs .btn-lg`, `.btn-block`; text link `.link`; `…` button `.dots`.
- Cards: `.card` (`.card-head` with `h2 > i` icon + `.link`), `.card-soft` (pink), `.card-pad-0`.
- AI banner: `.ai` > `.ai-ic` + `.ai-txt` (h2 + p) + `.ai-act` buttons or `.ai-ask` (input + button). Use it for every "AI" strip in the mock-ups.
- Stats: `.stat` > `.stat-ic(.green|.amber|.blue|.purple|.ink)` + `.stat-label .stat-val .stat-foot` with `.delta` (`.down`). Put in `.grid.g-4` / `.g-5` / `.g-6`.
- Status: `.badge` + `.b-green .b-amber .b-blue .b-purple .b-pink .b-red .b-ink` (`.no-dot`). Chips: `.chips > .chip` (add `data-toggle` to make them selectable). Small tag: `.tag`. Rotated label like the website: `.label-tag(.pink)`.
- Tabs: `<div class="tabs" data-tabs="x" data-filter=".grid-x > *">` with `<button class="tab is-active" data-tab="all">All <span class="n">24</span></button>`; panels `<div data-pane-of="x" data-pane="k" hidden>`; with `data-filter`, children carry `data-cat="live draft"`. `.pills` instead of `.tabs` for rounded pill tabs.
- Toolbar: `.toolbar` > `.search` (icon + input), `select.select`, `.view-toggle` (two buttons).
- Forms: `.field > label + .input / .textarea / .select + .hint`; `.input-ic` (icon inside); `.check`; `.toggle > input + span`; `.otp` (6 inputs); option cards `.opt` (inside `[data-single]` for pick-one) and `.opt.opt-sm`.
- People: `.who` (`img.av` + b + small), `.av-sm/-lg/-xl`, brand logos as `<span class="logo-mark" style="width:44px;height:44px;font-size:11px;background:#4A2C1D">GRIND<br>&amp; CO.</span>`, `.socials` with `ph-fill ph-instagram-logo c-ig` / `ph-tiktok-logo c-tt` / `ph-youtube-logo c-yt` / `ph-facebook-logo c-fb` / `ph-linkedin-logo c-li`.
- Media: `.thumb(.sq|.wide|.tall)` > img + `.play` + `.dur` + `.tl` (top-left badge).
- Lists: `.list > .li` (`.li-ic` + `.li-main` b/small + right side). Tables: `.card.card-pad-0 > .tbl-wrap > table.tbl`. `.num` for numbers.
- Progress: `.bar > span style="--w:60%"` (`.green`, `.thin`). Horizontal bars: `.hbars > .hbar` (label, `.bar`, `b` value).
- Charts: `<div class="chart" data-points="1,3,2,5" data-labels="9 Nov,16 Nov,…" data-peak="287,400 followers"></div>` (app.js draws an animated pink area chart). Donut: `<div class="donut" style="background:conic-gradient(#E31276 0 42%,#FF9ED3 0 70%,#8B3DFF 0 86%,#0E0E12 0)"><div class="in"><b>1.2M</b><small>reach</small></div></div>` + `.legend > .lg` (`.sw` swatch, name, value).
- Timeline: `.tl-list > .tl-item(.done|.now)` > `.tl-dot` + div(b, small) + right text.
- Messages: `.chat` > `.chat-list` (`.search`, `.pills`, `.conv(.is-on)`), `.chat-thread` (header, `.msgs > .msg(.me) > img.av-sm + .bub(text + time)`, `.composer` with input + `button[data-send]`), `.chat-info` (right panel). On phone add a back button `[data-chat-back]` in the thread header.
- Modal: `<div class="modal" id="m-x"><div class="modal-box"><button class="modal-x" data-close>…</button>…</div></div>`, opened by `data-open="m-x"`.
- Notes: `.note` (dashed, icon). Layout helpers: `.grid .g-2 .g-3 .g-4 .g-5 .g-6 .g-main (1.65fr/1fr) .g-side (1fr/340px) .span-2 .row .row-between .wrap .stack .muted .small .xs .strong .pk .mt-8/12/16`.

## Step flows and auth (no sidebar)
- Sign-up flows: `<body class="flow-page">`, a `.flow-top` bar (logo, Back `[data-prev]`, `.flow-prog` with `<small data-step-label></small><div class="bar"><span></span></div>`, `.saved` "Autosaved", Save & exit link to `../index.html` or overview), then `<div class="flow" data-flow="Step">` with `<nav class="steps">` of `<a data-goto="1"><span class="n">1</span><span class="t">Label</span></a>` and the panes `<section class="step-pane" data-step="1">` (`.step-head` h1 + p, content, `.step-foot` with `[data-prev]` and `[data-next]`; last Next gets `data-done="overview.html"`). URL hash `#step-3` opens a step directly.
- Log in / join: `.auth` grid: `.auth-art` (dark, big italic headline, photos) + `.auth-form > .auth-box`. SSO: `.sso` buttons with `ph-fill ph-google-logo` / `ph-apple-logo` / `ph-facebook-logo`.

## Sample people and brands (use consistently)
- Brand user: **Grind & Co.**, independent coffee house, Manchester, owner Neil D. Logo mark brown `#4A2C1D`.
- Creator user: **Sarah M.**, Manchester, food & lifestyle, photo `hp2-blonde.jpg`, 23.5K followers, 4.8% engagement.
- People photos: Sarah M. `hp2-blonde.jpg`, James R. `p4.jpg`, Aisha K. `hp2-main.jpg`, Matt T. `p8.jpg`, Chloe B. `p15.jpg`, Daniel F. `hp2-young.jpg`, Amy R. `p9.jpg`, James T. `p11.jpg`, Priya `p3.jpg`, Tom `p14.jpg`, Grace `hp2-hijab.jpg`, Leo `p6.jpg`.
- Other brands (logo-mark colours): Bloom Beauty `#F06BA8`, Peak Nutrition `#2E9E5B`, Northwest Escapes `#3A8FD9`, CityFit Gym `#F08A24`, Manchester Food Fest `#7B4FD6`, GlowSkin `#E8A0B4`, FitPulse `#111`, PureSkin `#9BC7B5`, EcoHome `#5E8C3A`, StyleHub `#222`, Travel Collective `#2C7DA0`, BrightBricks `#D94F3D`, Manchester Eats `#E0592A`.
- Content photos (`img/`): coffee `feed6.jpg post6.jpg post12.jpg goal-local.jpg`, food `post2.jpg post9.jpg post11.jpg`, skincare `feed5.jpg post8.jpg`, gym `feed4.jpg post1.jpg post5.jpg`, fashion `post10.jpg goal-sales.jpg`, events `feed1.jpg goal-event.jpg hero-p2.jpg`, gifts `post4.jpg goal-launch.jpg`, people at work `step-connect.jpg step-engage.jpg step-impact.jpg`, camera `goal-content.jpg`, studio `studio.jpg`, headphones `post7.jpg`, shopfront `post3.jpg feed8.jpg`.

## Check your pages
`python "C:/Users/SADIKA~1/AppData/Local/Temp/claude/s/506046663983/scratchpad/app/shot.py" <out_dir> <width> app/brand/people.html …` starts a local server, screenshots each page (full page) and prints sideways-overflow and console errors. Run at 1440 and 375 (and 1024 / 768 for complex layouts), look at the screenshots, fix, repeat. `FULL=0` for viewport-only shots.

## Added after first builds
- `[hidden]` always hides (safe on `.grid` panes). `.btn-danger` red button. On phones `.card-pad-0` keeps zero padding.
- Charts: `data-min="240000"` sets the bottom of the y-axis (use for growth lines).
- `<button class="btn btn-sm btn-ghost" data-connect="Runway">Connect</button>` turns into a green "Connected" badge with a toast.

## Folder layout (important)
Vercel serves `name.html` at `name/`, which breaks relative paths, so every screen is a folder: `app/brand/overview/index.html` (URL `app/brand/overview/`). From a screen: shared files are `../../assets/app.css`, images `../../../img/x.jpg`, sibling screens `../people/`, other side `../../creator/overview/`. Only `app/index.html` (the screen map) stays at the app root.
