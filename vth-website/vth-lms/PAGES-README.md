# VTH LMS reskin prototype: how pages work

Folder: `vth-website/vth-lms/` in the git worktree `D:\Office\Clients\Neil Degg\VTH Website - Version 1\lms-worktree` (local branch `vth-lms`).
**Local only: no push** until QA 2 closes and Sadik's go is passed on by the PM.

Serve it locally:

```
python -m http.server 8732 --directory "D:\Office\Clients\Neil Degg\VTH Website - Version 1\lms-worktree"
```

Then open http://127.0.0.1:8732/vth-website/vth-lms/dashboard.html?as=master.
- `?as=master|sub|company|individual` picks the account, and the choice is remembered.
- The "View as" strip at the top does the same.
- The strip also links to `sitemap.html`, which lists every page.

## Who owns what (never edit the other builder's files)

| Files | Owner |
|---|---|
| Shell: `lms.css`, `lms.js`, `lms-ui.js`, `lms-data.js`, `lms-pops.js`, `index.html`, `tools/` | VTH Website builder. **Ask before any change.** If you need a helper or a CSS rule, ask for it. |
| `l-*.html` (every learner page) | Learner builder: Individual Learner I1–I34, Company Learner C1–C12 |
| Every other `*.html` | VTH Website builder: Master, Sub Account, the pages shared by all accounts, and the error pages |

## How a file name is chosen (`LMS.fileOf(path, role)` in lms-data.js)

1. Start from the live path: drop the leading `/` and any `en/`, turn `/` and `_` into `-`, and add `.html`.
   - `/learner-course/report` becomes `learner-course-report.html`.
2. Learner accounts get the `l-` prefix (`l-learner-course-report.html`), EXCEPT the paths in `LMS.SHARED`. Those are one page for all 4 accounts (Shop, Invoices, F2F, Onboarding, Courses catalogue, Recent Updates and so on), built by the VTH Website builder. Learners link to those files without the `l-`.
3. Query strings stay, and the sidebar matches them:
   - `l-settings.html?tab=onepage`
   - `course-cat-all.html?pill=vocational`

## Stubs: every menu page already has a file

`tools/make-stubs.py` created a stub for every menu page, so every sidebar link already works. A stub shows "Design on the way".

To build a page, replace the stub's `PAGE({...})` block, keeping the `<head>` exactly as it is.

A page reached only from inside another page (a detail page, an "Add…" form) needs a new file:
- copy any stub;
- name it by the same rule;
- give it `menu: '/the/menu/path'` so the sidebar marks its parent.

## The page block

```html
<script>
PAGE({
  id: 'I3',                                  // inventory number(s), for QA's map
  path: '/learner-course',                   // live path
  title: 'My Courses',                       // or function (c) { return ... }
  roles: ['company', 'individual'],          // other accounts get the 403 page inside the shell
  menu: '/learner-course',                   // optional: which sidebar item to mark (default: path + query)
  group: 'My Courses',                       // optional: breadcrumb group (default: from the menu)
  parent: ['My Courses', '/learner-course'], // optional: extra breadcrumb link
  pops: {                                    // page-specific pop-ups; prefix the ids with your page (e.g. lcReset)
    lcReset: { code: 'I3', t: 'Reset this course?', tone: 'coral', ic: 'alert',
      body: '<p class="pop__lead">…</p>',      // a string, or function (c) { return html }
      acts: [{ t: 'Cancel', kind: 'ghost', close: 1 }, { t: 'Reset', kind: 'danger', done: 'Toast text' }] }  // go: 'otherPopId' chains pop-ups
  },
  render: function (c) { return UI.head({...}) + ...; },   // returns HTML; the shell adds the breadcrumb
  mount: function (el, c) { }                // optional: runs after render
});
</script>
```

`c` (the context) contains:
- `c.role`: master, sub, company or individual;
- `c.learner`: true for both learner accounts;
- `c.R`: the account (name, org, initials, label);
- `c.q`: the URLSearchParams;
- `c.href(path)`: gives the right file for this account;
- `c.toast(msg)`;
- `c.openPop(id)`.

Any element with `data-pop="id"` opens that pop-up. Any element with `data-toast="text"` shows the text as a toast.

The shared pop-ups (G1–G32) already exist. Use their ids, for example `data-pop="frozen"`, `"purchaseBundle"`, `"terms"`, `"confirmDelete"` or `"requestHelp"`. The full list is in `lms-pops.js`.

## Helpers (`lms-ui.js`, global `UI`); each returns an HTML string

| Helper | What it makes |
|---|---|
| `UI.head({eyebrow, title, intro, acts:[btn]})` | Page title block (the page's h1) |
| `UI.btn({t, kind:'primary'\|'white'\|'dark'\|'danger', ic, pop, toast, href})` | Button or link |
| `UI.stats([{t, v, sub, tone:'violet'\|'yellow'\|'mint'\|'coral'\|'lav', ic, act}])` | Stat tiles |
| `UI.card({t, sub, acts, body, tone})` | White block with a title |
| `UI.tabs({items:[{t, n, body}], pills, label, active})` | Tabs with keyboard support |
| `UI.table({id, caption, rows, cols:[{t, k \| f(row), num}], size, ph, filters:[{k, t, opts}], select, bulk:[btn], acts:[{t, ic, pop \| toast}], tools:[btn], search:false})` | Paginated table with search and filters. **Every list must use it.** On phones it turns into cards. |
| `UI.cards({id, items, size, card(item, i), search, filters, cls:'g--3'})` | Paginated grid of cards; use the `.ccard` markup inside |
| `UI.form({fields:[{t, type, opts, ph, req, full, help, val}], cols:1\|2\|3, submit:'Save', cancel:'Cancel', ok:'toast text', okPop:'popId', extra:[btn]})` | Form. Required fields are checked, then it shows the toast or opens `okPop`. `submit:false` gives a form with no buttons (for use inside pop-ups). |
| `UI.badge(text)` | Status pill; its colour comes from the word (Active, Expired, Pending…) |
| `UI.note(html, tone, ic)` | Coloured notice |
| `UI.kv([[label, html]])` | Label/value list |
| `UI.bars([{l, v}])` | Bar chart |
| `UI.progress(pct)` | Progress bar |
| `UI.person(p)` | Avatar, name and email |
| `UI.grid('g--3', [html])` | Plain grid |

Sample data is in `UI.data`:
- `people`: 120 learners with `name`, `email`, `code`, `sub`, `role` and `status`;
- `courses`: 30 titles;
- `subs`;
- `date(i)`, `money(n)`, `pick(arr)`;
- `img(i, sector)`, for photos in `../img/hub/<sector>/`.

Useful CSS classes:
- `.stack` (vertical gap) and `.row2` / `.row2--even` (two columns);
- `.g--2/3/4` (grids);
- `.ccard`, with `.ccard__img`, `.ccard__b`, `.ccard__meta` and `.ccard__f`;
- `.list`, `.ticks`, `.price`, `.muted`.

The shell's toast, panels and drawer are already handled. Don't add anything that floats over content: that's the PM's rule for the chat button.

## Rules (from the PM)

- **Redesign only:** every field, tab and pop-up the inventory lists for that page is there.
- Pagination on every list.
- UK English, £.
- Photos from `UI.data.img`, which are the hub photos already used on the website.
- Self-check at 1440, 768 and 390.
- QA 2 hand-over for each group:
  - (a) the folder and commit;
  - (b) a map like "S17 = allocate-multiple-courses.html", including the pop-ups;
  - (c) the summary line from `python "D:/Office/Clients/Neil Degg/qa-scripts/qa2/lms-crawl.py" <url>`.
- **Commit only your own files:** `git add vth-website/vth-lms/l-*.html`. Never `git add -A`. If git says `index.lock` exists, wait a few seconds and try again, because two builders share this worktree.
