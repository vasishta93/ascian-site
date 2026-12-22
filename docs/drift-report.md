# Design drift report

Branch `claude/design-system`, tidy-up on top of 66d41c9. No copy, metrics, client names, email or link destinations changed, except the services anchors (item 10).

Checks: `npm run build && npm run check` pass (11 generated files match src). `npm run build-storybook && node scripts/shots.mjs` gives 100 stories, 0 problems. `node scripts/audit.mjs page:<all six>` shows 0 text nodes below AA. What axe still reports is listed under "Left as is".

## Fixed, by item

1. **Grid-scoped card styles.** Each card now carries its own class: `.case-card`, `.practice-card`, `.service-card` and `.capability-card`, set in the component JS. The grids (`.case-grid`, `.practice-grid`, `.service-grid`, `.caps`) keep layout only. Standalone stories (for example Case card / With logo) now render like the page. I dropped `.service-grid .go` because no markup uses it.
2. **Descendant selectors.**
   - `.hv-proof div` → `.hv-proof > div`. Identical, because the inner elements are `b`/`span`.
   - `.case-metrics div` → `.case-metrics > div`. The old selector also padded the inner `.m-num`/`.m-label` divs. To keep the render identical, the cell padding is now `32px 36px` and the label margin-top is `38px`, which is what was actually on screen.
   - Owner decision: the intended spacing was probably `16px 18px` with a `6px` gap. The metric tiles look roomy because of this bug.
3. **Inline styles → classes.**
   - `.practice-card-head` replaces the practice card's inline header row.
   - `.link` (typography.css) is the accent link in muted copy. It's used for the home side notes and the contact details.
   - `.svc-row` sets `text-decoration: none`, and `.svc-note` replaces the inline `<b style>`.
   - `.feature-split-quote` is the about motto.
   - The contact page's `margin-top:8px` was dropped. It never had any effect because it collapsed into the 16px margin above.
   - The form now lives in the new `src/components/contact-form/contact-form.css`, added to `css-order.js` after `faq`.
4. **Contact form a11y.** Labels use `for`/`id` (`contact-name`, `contact-email`, `contact-message`; the prefix is an optional `id` prop). Name and email have `autocomplete`. The form is still unwired (`onsubmit="return false;"`) and the visible note is unchanged.
5. **Hard-coded colours → tokens.**
   - `--accent-hover` (#daf65a)
   - `--line-strong` (#333c4c)
   - `--accent-rgb` (200, 240, 60), used for the hero-visual pulse alphas
   - `--accent-border` (rgba(accent, .35), the tag chip)
   - Also new: `--radius-sm` (3px) and `--radius-pill` (20px), which replace the literals.
6. **Names.**
   - The row link `.svc-row .cta` is now `.svc-cta`.
   - `founder`/`founder-copy`/`founder-fig`/`.cap` are now `feature-split`/`feature-split-copy`/`feature-split-fig`/`feature-split-cap`.
   - `.hero-actions`/`.cta-actions` are now `.actions` and `.actions--center`, produced by `actions()` in button.js.
   - The `.cta` collision was a real bug: the CTA band's `.cta { text-align:center }` was centring the service-row link on mobile. After the rename the link is left-aligned with the rest of the row (visible at 390, see pixel diff).
7. **Labels.** There are now six tokens in tokens.css: sizes `--label-xs` 10.5px, `--label-sm` 11px, `--label-md` 12px, and tracking `--track-tight` .08em, `--track-mid` .14em, `--track-wide` .2em. Every mono uppercase label uses one of each (table below). A new Storybook story, Foundations / Labels, shows the set.
8. **Joined cells.** Shared `.joined` utility in layout.css: `gap:1px` on a `--line` background, `--bg-2` cells. `.method`, `.steps`, `.case-metrics` and `.hv-proof` now use it and keep their own columns and radius. The motif is documented in a comment in tokens.css; `.impact` is noted there as the border-drawn variant. New story: Foundations / Joined cells.
   - I removed the per-breakpoint `border-top` on `.method-step:nth-child(n+3)` and `.step:nth-child(n+2)`. On top of the 1px gap they drew 2px rules between some rows and 1px between others when stacked. Now every rule is 1px.
   - Removed redundant `1fr 1fr` media rules on `.case-metrics` and `.impact`.
9. **Unused CSS.** I checked pages, stories and the generated HTML: none of `unused.css` or `.hl-ink` was referenced. The file and its `css-order.js` entry are deleted, and `.hl-ink` is removed from typography.css.
10. **Services anchors.** The offers section is now `id="growth"` and the rows are `diagnostic` / `sprint` / `build` (the offer keys). I removed the `rowIds` workaround. All six home links (`#growth #community #ai #diagnostic #sprint #build`) resolve.
11. **FAQ / nav.**
    - Opening one FAQ item now resets `aria-expanded="false"` on every button.
    - Each button has `id` and `aria-controls`. Each answer has `id`, `role="region"` and `aria-labelledby`. The `+` glyph is `aria-hidden`.
    - The nav has `id="primary-nav"`, and `.nav-toggle` has `aria-controls="primary-nav"`.
12. **Other fixes.**
    - Global `:focus-visible` ring (2px accent, 3px offset) in base.css. Form fields use offset 0 plus an accent border.
    - Contrast: `--muted-2` #6b7380 → #7e8694. The old value measured 3.6–4.1:1; the new one gives 5.30 / 5.07 / 4.88 / 4.69:1 on `--bg` / `--bg-2` / `--panel` / `--panel-2`, and stays dimmer than `--muted` (6.5–7.4:1).
    - Practice cards rendered all their text underlined, because the anchor's decoration propagates. Same bug as the service row's inline workaround; fixed with `text-decoration:none` on `.practice-card`.
    - The footer column heads were `h4` with no `h3` (axe heading-order). They are now `h2`; typography.css styles h1–h4 the same, so the change is invisible.
    - The service-row numerals are now `aria-hidden`.

## Label values changed (old → new)

| Selector | Size | Tracking |
|---|---|---|
| `.eyebrow` | 12 (md) | .22 → .2em |
| `.tag`, `.case-kicker` | 11 (sm) | .18 → .2em |
| `.case-metrics .m-label` | 10.5 (xs) | .1 → .08em |
| `.hv-state`, `.hv-proof span` | 10.5 (xs) | .12 → .14em |
| `.tag-chip` | 10.5 (xs) | .16 → .14em |
| `.service-card .dur` | 11 (sm) | .16 → .14em |
| `.feature-split-cap` (was `.founder-fig .cap`) | 11 (sm) | .1 → .14em |
| `.tst .who .role` | 11.5 → 11px | .08em |
| contact form labels | 12 (md) | .1 → .08em |
| unchanged, now on tokens | `.t-label`, footer heads (11/.2), `.step .flag` (10.5/.14), `.impact-cell .label` (12/.14), `.more`, `.svc-cta` (12/.08), form note (11) | |

All labels that were `--muted-2` also take the new, lighter `--muted-2`.

## Left as is

- **The 34px / 32px button-row margins.** `.actions` keeps 34px and `.actions--center` 32px, so nothing moves. Unify if wanted.
- **Service-row numerals** (`--line` on panel, 1.21:1). These are decorative, which the brief exempts. Axe still reports them as color-contrast.
- **Heading order on work and insights.** Card `h3` follows the page `h1` directly, with no section `h2`. Fixing it needs a visible or visually hidden heading, which means new copy, so I didn't.
- **`.impact` borders.** It keeps its border-drawn cells. Converting it to `.joined` would shift text by sub-pixels.
- **Unused props.** `--accent-dim` is defined but unused. The optional `style` props on `button()` and `panel()` are now unused. I kept them for API stability.
- **Class renames for anyone writing docs or skills against the old names:** `founder*` → `feature-split*`, `hero-actions`/`cta-actions` → `actions`/`actions--center`, row `.cta` → `.svc-cta`, footer `h4` → `h2`, `unused.css` removed. `DESIGN-SYSTEM.md` did not exist in the tree when I checked.

## Content drift for the owner (not changed)

- **Nurrish metric label.** Home says "membership revenue"; work.html says "revenue (30 days)" (`homeLabel` in `src/content/cases.js`).
- **Mentoring.** about.html Leadership "Enabler — Mentors founders and students" conflicts with the brief, which excludes mentoring. Related lines: about "Founder, collaborator and enabler…" and home founder block "an enabler for the next generation of ideas".
- **Start year.** Home founder block says "Since 2013, Vasishta has built startups". About says "Has built startups since 2011" and "Since 2011 · The long game". The company year 2013 is consistent everywhere.
- **Services Community section vs work.html.**
  - Scalix: kicker "Founder ecosystem" vs "Community · Founder ecosystem"; logo alt "Scalix" vs "Scalix by LetsVenture"; description drops "in a 90-day engagement".
  - Bugasura is titled "Event-led GTM".
- **Rush sales figure.** The work impact strip says "₹10.7L"; the Rush card says "₹10.72L" (rounding).
- **Step 03 duration.** The home steps flag says "3 weeks +"; the offers say Sprint "3 weeks" and Build "3 weeks + 30 days".
- **"Book a 20-minute fit call" destinations.** It goes to the Calendly link on contact.html but to contact.html everywhere else. The Calendly URL is still marked pending in `site.js`.
- **Footer Resources links.** "AI MVP playbook" and "AI automation" both point to plain `insights.html`.
- **Stale comment.** The `src/content/cases.js` header mentions `homeDesc`, but nothing defines or uses it.

## Pixel diff vs baseline (`orig`, 1440 and 390, full page)

Two runs.

**Full run: current build vs baseline.** Every page differs at both widths. In every case the differences are:
- label text: tracking changes plus the new `--muted-2` colour, wherever faint text appears (footer base line, hero-visual numbers);
- the practice-card underline removal (home);
- the items below.

Page heights are unchanged at 1440. At 390 they change as follows:
- about, index and services: −2px, from the single-rule fix in method/steps;
- work: −1px, from the testimonial role going 11.5 → 11px;
- index and services also show the service-row link at 390, now left-aligned instead of accidentally centred.

**Structure-only run: label and colour values reverted, everything else kept.**
- about, contact, insights, services and work at 1440: identical.
- insights-390 and work-390: identical.
- index-1440: differs only in the practice-card underline removal.
- contact-390: an anti-aliasing-only difference on the menu button (0 px over threshold).
- about/index/services-390: the 2px rule fix plus the service-row link alignment.

So all the class/selector rescoping, the inline-style removal, the token swaps, `.joined`, the renames and the form CSS are pixel-neutral.
