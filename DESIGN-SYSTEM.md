# Ascian Solutions design system: graph

**First touch point for any design or UI work.** Read this before opening Storybook or source files. It tells you what exists, what each part is for, how parts compose, and which tokens they read. The tables in the *Inventory* block are generated from source by `scripts/graph.mjs` (run by `npm run build`; `npm run check` fails if they are stale). Everything else here is hand-written guidance: update it when you change the system.

## Layers

```
tokens (src/styles/tokens.css)
  └─ globals (src/styles: base, layout, typography, motion)
       └─ primitives (button, brand, eyebrow/tag, tag-chip, panel, section)
            └─ components (cards, bands, grids, hero, faq, form…)
                 └─ shells (site-header, site-footer, page frame/document)
                      └─ sections (src/pages/<page>.js → sections.<name>)
                           └─ pages (6) → generated root *.html
```

Rules of composition:
- Pages compose **sections**; sections compose **components** inside a `section()`; components compose **primitives**. A page never styles anything itself.
- Copy and facts come from `src/content/` (`site`, `cases`, `offers`) or the page file, never from a component.
- A component owns the classes it defines (see *Owns classes*). Don't style another component's classes from outside; add a prop or a modifier to the owner.

## Tokens: what to reach for

| Need | Token(s) | Notes |
|---|---|---|
| Page background | `--bg` | Ink `#0b0d10`. Theme is dark only. |
| Inset cells, joined-cell grids, form fields | `--bg-2` | |
| Card surface / hover | `--panel` / `--panel-2` | Panels lift and switch to `--panel-2` on hover. |
| Text / secondary / labels | `--fg` / `--muted` / `--muted-2` | `--muted-2` is the dimmest text allowed (AA on every surface). |
| Hairlines | `--line-soft` < `--line` < `--line-strong` | Section borders, card borders, hover borders. |
| The accent | `--accent`, `--accent-hover`, `rgba(var(--accent-rgb), a)` | **Lime is rationed.** It goes on the primary button, the hero headline highlight (`.hl`), the hero engagement panel, the key figure in each case card (first metric), impact numbers, the brand mark and the focus ring. Nowhere else: eyebrows, chips, step numbers, links and bullets are neutral. `--accent-ink` for text on lime. |
| Type families | `--font-display` (Space Grotesk), `--font-body` (Inter), `--font-mono` (JetBrains Mono) | Self-hosted in `fonts/` via `fonts.css`. |
| Headline sizes | `.display-xl` (h1 only), `.display-l` (section h2), `.display-m` (split-block h2) | In `typography.css`. |
| Mono labels | `--label-xs/sm/md` + `--track-tight/mid/wide` | **Sentence case**, never uppercase. Each label picks one size and one tracking from this set. Mono is for meta and figures. |
| Shape | `--radius` (4px), `--radius-sm` (3px, inset tiles), `--radius-pill` | |
| Layout | `--max` (1240px), `--gutter` | `.shell` centres content; `section()` gives vertical rhythm (`size: 'tight'` for dense bands). |
| Motion | `--ease`, `.reveal` | One fade-and-rise reveal on scroll. Hover is a colour or surface step only (no lift); press scales to .98. No looping animation. All off under reduced motion. |

## Motifs → where they live

| Motif | Implementation |
|---|---|
| Corner tick (the signature) | `.panel--tick::before` (primitive **panel**) on case cards, plus `.hero-visual::before`. Only on the two colour moments: do not add it to other cards |
| Mono eyebrow with leading rule | `.eyebrow` (`eyebrow()`), always above a display heading |
| Numbered items 01, 02 | `.idx` (practice card), `.n` in service-row / steps / method / values |
| Category tag chip | `.tag-chip` (`tagChip()`): sentence-case mono, neutral hairline pill |
| Big metric numerals | `.m-num` (case card), `.hv-proof b` (hero visual), `.impact-cell .num` (impact strip) |
| Joined cells (1px hairline grid) | `.joined` utility in `layout.css`: method, steps, case-metrics, hv-proof |
| Dashed placeholder | **No component yet** (the old unused `.quote` class was removed). Testimonial placeholders are regular `testimonial()` cards with placeholder text. If you need a missing-content box, add a `placeholder` primitive (dashed `--line` border, `--muted-2` mono text) rather than an inline style. Never fake content. |

## Polish rules (unslop pass, 2026-12)

- Headlines end without a full stop; paragraphs keep theirs.
- Heading weight 600, never 700+ (the brand wordmark is the exception).
- One primary button per view: the header "Book a call" is the ghost variant so the hero CTA leads.
- No decorative backgrounds (the hero grid was removed) and no fake-live motion (the hero dot is static).
- Three case cards: two up, the third spans the row (`.case-grid--3`, applied automatically by `caseGrid`).

## Choosing a component

| You need… | Use | Not |
|---|---|---|
| A section title | `sectionHead({ eyebrow, title, side? })` | a bare `<h2>` |
| The page's h1 | `pageHero()` (interior) or `hero()` (home only) | a second h1 anywhere |
| A row of buttons | `actions(buttons, { align })` | hand-written `.btn` groups |
| A client result | `caseCard()` / `caseGrid()` with data from `content/cases.js` | new metric markup |
| An offer | `serviceRow()` (numbered rows) with `content/offers.js` | `serviceCard()` |
| A resource / status card | `serviceCard()` (pill label + key/value footer) | |
| Practice area teaser | `practiceCard()` / `practiceGrid()` | |
| Steps with durations and bullets | `steps()` (3 items) | `method()` |
| Short labelled sequence or roles (4 items) | `method()` | |
| Capability or feature list (4 up) | `capabilityGrid()` | |
| Commitments / values (5 up) | `values()` | |
| Copy beside a picture or form | `featureSplit({ left: featureCopy(), right: featureFigure() \| contactForm() })` | |
| Big numbers in a bar | `impactStrip()` | |
| Names as chips | `logoWall()`; logos as images: `trustBand()` | |
| Closing call to action | `ctaBand()` (every page ends with one, except Contact) | |
| Q&A | `faq()` (one open at a time; behaviour in `src/scripts/site.js`) | |

## Page map

| Page | Sections in order (keys of `sections`) |
|---|---|
| home (`index.html`) | hero → trust → practice → results → services → start → founder → cta |
| services | hero → offers (`#growth`, rows `#diagnostic` `#sprint` `#build`) → method → community → ai → faq → cta |
| work | hero → impact → cases → wall → testimonials → cta |
| about | hero → story → leadership → values → cta |
| insights | hero → resources → cta |
| contact | hero (Calendly + email) → reach (copy + form) |

Every section is a story under **Sections/** and every page under **Pages/** (desktop and mobile). Baselines frozen by the design skills appear under **Baselines/**.

## Working on design

Use the design skill family (`.claude/skills/design` → `design-baseline` → `design-review` → `design-ideate` → `design-translate`). In short: freeze a baseline, review it, explore variants in a design artifact while the baseline stays in view, then translate the pick into `src/` and refresh the baseline.

## Inventory (generated)

<!-- graph:start (generated by scripts/graph.mjs; do not edit inside these markers) -->
### Composition

```mermaid
flowchart LR
  subgraph Pages
    page_about[about]
    page_contact[contact]
    page_home[home]
    page_insights[insights]
    page_services[services]
    page_work[work]
  end
  brand(brand)
  button(button)
  capability_card(capability-card)
  case_card(case-card)
  contact_form(contact-form)
  cta_band(cta-band)
  eyebrow(eyebrow)
  faq(faq)
  feature_split(feature-split)
  hero(hero)
  hero_visual(hero-visual)
  impact_strip(impact-strip)
  logo_wall(logo-wall)
  method(method)
  page_hero(page-hero)
  panel(panel)
  practice_card(practice-card)
  section(section)
  section_head(section-head)
  service_card(service-card)
  service_row(service-row)
  steps(steps)
  tag_chip(tag-chip)
  testimonial(testimonial)
  trust_band(trust-band)
  values(values)
  page[[page]]
  site_footer[[site-footer]]
  site_header[[site-header]]
  case_card --> eyebrow
  cta_band --> button
  cta_band --> eyebrow
  cta_band --> section
  feature_split --> eyebrow
  hero --> button
  hero --> eyebrow
  hero_visual --> eyebrow
  page --> site_footer
  page --> site_header
  page_about --> cta_band
  page_about --> feature_split
  page_about --> method
  page_about --> page_hero
  page_about --> section
  page_about --> section_head
  page_about --> values
  page_contact --> contact_form
  page_contact --> feature_split
  page_contact --> page_hero
  page_contact --> section
  page_hero --> button
  page_hero --> eyebrow
  page_home --> button
  page_home --> case_card
  page_home --> cta_band
  page_home --> feature_split
  page_home --> hero
  page_home --> hero_visual
  page_home --> practice_card
  page_home --> section
  page_home --> section_head
  page_home --> service_row
  page_home --> steps
  page_home --> trust_band
  page_insights --> cta_band
  page_insights --> page_hero
  page_insights --> section
  page_insights --> service_card
  page_services --> capability_card
  page_services --> case_card
  page_services --> cta_band
  page_services --> faq
  page_services --> method
  page_services --> page_hero
  page_services --> section
  page_services --> section_head
  page_services --> service_row
  page_work --> case_card
  page_work --> cta_band
  page_work --> impact_strip
  page_work --> logo_wall
  page_work --> page_hero
  page_work --> section
  page_work --> section_head
  page_work --> testimonial
  practice_card --> tag_chip
  section_head --> eyebrow
  service_row --> tag_chip
  site_footer --> brand
  site_header --> brand
  site_header --> button
```

### Components and shells

| Unit | Owns classes | Composes | Used in | Stories |
|---|---|---|---|---|
| **brand** (component)<br>`src/components/brand`<br>`brand()` | `.brand` `.brand-mark` `.brand-text` | — | via site-footer<br>via site-header | yes |
| **button** (component)<br>`src/components/button`<br>`button()` `actions()` | `.btn` `.btn-primary` `.btn-ghost` `.actions` `.actions--center` | — | home/founder<br>via cta-band<br>via hero<br>via page-hero<br>via site-header | yes |
| **capability-card** (component)<br>`src/components/capability-card`<br>`capabilityCard()` `capabilityGrid()` | `.caps` `.capability-card` | — | services/ai | yes |
| **case-card** (component)<br>`src/components/case-card`<br>`caseCard()` `caseGrid()` | `.case-grid` `.case-card` `.case-top` `.case-logo` `.case-kicker` `.case-metrics` `.case-grid--3` | eyebrow | home/results<br>services/community<br>work/cases | yes |
| **contact-form** (component)<br>`src/components/contact-form`<br>`contactForm()` | `.contact-form` | — | contact/reach | yes |
| **cta-band** (component)<br>`src/components/cta-band`<br>`ctaBand()` | `.cta` `.cta-email` | eyebrow, button, section | about/cta<br>home/cta<br>insights/cta<br>services/cta<br>work/cta | yes |
| **eyebrow** (component)<br>`src/components/eyebrow`<br>`eyebrow()` `tag()` | — | — | via case-card<br>via cta-band<br>via feature-split<br>via hero<br>via hero-visual<br>via page-hero<br>via section-head | yes |
| **faq** (component)<br>`src/components/faq`<br>`faq()` | `.faq` `.faq-item` `.faq-q` `.faq-a` | — | services/faq | yes |
| **feature-split** (component)<br>`src/components/feature-split`<br>`featureSplit()` `featureCopy()` `featureFigure()` | `.feature-split` `.feature-split-copy` `.feature-split-fig` `.feature-split-cap` | eyebrow | about/story<br>contact/reach<br>home/founder | yes |
| **hero** (component)<br>`src/components/hero`<br>`hero()` | `.hero` `.hero-inner` `.hero-head` | eyebrow, button | home/hero | yes |
| **hero-visual** (component)<br>`src/components/hero-visual`<br>`heroVisual()` | `.hero-grid` `.hero-visual` `.hv-head` `.hv-dot` `.hv-track` `.hv-n` `.hv-state` `.hv-proof` | eyebrow | home/hero | yes |
| **impact-strip** (component)<br>`src/components/impact-strip`<br>`impactStrip()` | `.impact` `.impact-cell` | — | work/impact | yes |
| **logo-wall** (component)<br>`src/components/logo-wall`<br>`logoWall()` | `.wall` | — | work/wall | yes |
| **method** (component)<br>`src/components/method`<br>`method()` | `.method` `.method-step` | — | about/leadership<br>services/method | yes |
| **page-hero** (component)<br>`src/components/page-hero`<br>`pageHero()` | `.page-hero` | eyebrow, button | about/hero<br>contact/hero<br>insights/hero<br>services/hero<br>work/hero | yes |
| **panel** (component)<br>`src/components/panel`<br>`panel()` | `.panel` `.panel--tick` | — | — | yes |
| **practice-card** (component)<br>`src/components/practice-card`<br>`practiceCard()` `practiceGrid()` | `.practice-grid` `.practice-card` `.practice-card-head` | tag-chip | home/practice | yes |
| **section** (component)<br>`src/components/section`<br>`section()` | — | — | about/leadership<br>about/story<br>about/values<br>contact/reach<br>home/founder<br>home/practice<br>home/results<br>home/services<br>home/start<br>insights/resources<br>services/ai<br>services/community<br>services/faq<br>services/method<br>services/offers<br>work/cases<br>work/impact<br>work/testimonials<br>work/wall<br>via cta-band | yes |
| **section-head** (component)<br>`src/components/section-head`<br>`sectionHead()` | `.sec-head` | eyebrow | about/leadership<br>about/values<br>home/practice<br>home/results<br>home/services<br>home/start<br>services/ai<br>services/community<br>services/faq<br>services/method<br>services/offers<br>work/testimonials<br>work/wall | yes |
| **service-card** (component)<br>`src/components/service-card`<br>`serviceCard()` `serviceGrid()` | `.service-grid` `.service-card` | — | insights/resources | yes |
| **service-row** (component)<br>`src/components/service-row`<br>`serviceRow()` `serviceList()` | `.svc-list` `.svc-row` `.svc-cta` | tag-chip | home/services<br>services/offers | yes |
| **steps** (component)<br>`src/components/steps`<br>`steps()` | `.steps` `.step` | — | home/start | yes |
| **tag-chip** (component)<br>`src/components/tag-chip`<br>`tagChip()` | `.tag-chip` | — | via practice-card<br>via service-row | yes |
| **testimonial** (component)<br>`src/components/testimonial`<br>`testimonial()` `testimonialGrid()` | `.tst-grid` `.tst` | — | work/testimonials | yes |
| **trust-band** (component)<br>`src/components/trust-band`<br>`trustBand()` | `.trust` `.trust-inner` `.trust-marks` `.trust-logos` | — | home/trust | yes |
| **values** (component)<br>`src/components/values`<br>`values()` | `.values` `.value` | — | about/values | yes |
| **page** (shell)<br>`src/shells/page`<br>`pageFrame()` `pageDocument()` | — | site-header, site-footer | every page | **missing** |
| **site-footer** (shell)<br>`src/shells/site-footer`<br>`siteFooter()` | `.site-footer` `.footer-grid` `.footer-brand` `.footer-col` `.footer-base` | brand | every page<br>via page | **missing** |
| **site-header** (shell)<br>`src/shells/site-header`<br>`siteHeader()` | `.site-header` `.nav-inner` `.nav-links` `.nav-cta` `.nav-toggle` | brand, button | every page<br>via page | **missing** |

### Global styles (`src/styles/`)

| File | Defines |
|---|---|
| `base.css` | `*` `html` `body` `.skip-link` `.skip-link:focus` `p` `a` `:focus-visible` `.skip-link:focus-visible` |
| `layout.css` | `.shell` `.section` `.section--tight` `.joined` |
| `motion.css` | `.reveal` `.reveal.in` `*` `*::before` `*::after` `html` |
| `tokens.css` | `:root` |
| `typography.css` | `h1` `h2` `h3` `h4` `.display-xl` `.display-l` `.display-m` `.eyebrow` `.eyebrow::before` `.lede` `.hl` `.tag` `.link` `.link:hover` |

### Tokens

| Token | Value | Read by |
|---|---|---|
| `--bg` | `#0b0d10` | site-header |
| `--bg-2` | `#10131a` | contact-form, hero-visual, impact-strip, logo-wall, site-header |
| `--panel` | `#131722` | button, faq, feature-split, hero-visual, panel, service-row, values |
| `--panel-2` | `#171b26` | panel, service-row, testimonial |
| `--fg` | `#f2f1ec` | button, case-card, contact-form, faq, feature-split, logo-wall, practice-card, service-card, service-row, testimonial, site-header |
| `--muted` | `#97a0ad` | brand, button, capability-card, case-card, contact-form, cta-band, faq, feature-split, hero-visual, impact-strip, logo-wall, method, practice-card, section-head, service-card, service-row, steps, tag-chip, trust-band, values, site-footer, site-header |
| `--muted-2` | `#7e8694` | case-card, contact-form, hero-visual, method, practice-card, service-row, steps, testimonial, trust-band, values, site-footer |
| `--line` | `#232833` | button, contact-form, faq, feature-split, hero-visual, impact-strip, logo-wall, panel, service-card, service-row, testimonial, values, site-footer, site-header |
| `--line-soft` | `#1b1f29` | hero-visual, page-hero, trust-band, site-footer, site-header |
| `--line-strong` | `#333c4c` | logo-wall, panel, service-row, tag-chip, values |
| `--accent` | `#c8f03c` | brand, button, case-card, contact-form, hero-visual, impact-strip, panel, testimonial, site-footer, site-header |
| `--accent-rgb` | `200, 240, 60` | globals only |
| `--accent-hover` | `#daf65a` | button |
| `--accent-border` | `rgba(var(--accent-rgb), .35)` | globals only |
| `--accent-dim` | `#9fc21e` | globals only |
| `--accent-ink` | `#0b0d10` | button |
| `--font-display` | `'Space Grotesk', system-ui, sans-serif` | brand, case-card, faq, hero-visual, impact-strip, service-row, testimonial |
| `--font-body` | `'Inter', system-ui, sans-serif` | contact-form |
| `--font-mono` | `'JetBrains Mono', ui-monospace, monospace` | brand, button, capability-card, case-card, contact-form, cta-band, faq, feature-split, hero-visual, impact-strip, logo-wall, method, practice-card, service-card, service-row, steps, tag-chip, testimonial, trust-band, values, site-footer, site-header |
| `--label-xs` | `12px` | case-card, hero-visual, steps, tag-chip |
| `--label-sm` | `12px` | case-card, contact-form, feature-split, service-card, testimonial, trust-band, site-footer |
| `--label-md` | `13px` | contact-form, impact-strip, practice-card, service-row |
| `--track-tight` | `0` | case-card, contact-form, practice-card, service-row, testimonial |
| `--track-mid` | `.01em` | feature-split, hero-visual, impact-strip, service-card, steps, tag-chip |
| `--track-wide` | `.02em` | case-card, trust-band, site-footer |
| `--radius` | `4px` | button, contact-form, faq, feature-split, hero-visual, impact-strip, logo-wall, panel, service-row, values, site-header |
| `--radius-sm` | `3px` | case-card, hero-visual |
| `--radius-pill` | `20px` | service-card, tag-chip |
| `--gutter` | `clamp(20px, 4vw, 56px)` | site-header |
| `--max` | `1240px` | globals only |
| `--ease` | `cubic-bezier(.2, .7, .2, 1)` | button, faq, logo-wall, panel, service-row, values, site-header |
| `--shadow` | `0 30px 60px -30px rgba(0, 0, 0, .6)` | hero-visual |
<!-- graph:end -->
