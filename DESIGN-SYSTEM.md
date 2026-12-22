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
| Page background | `--bg` | Ink `#090b0e`. Theme is dark only. A fixed dot field and film grain sit behind everything (`base.css`). |
| Inset cells, joined-cell grids, form fields | `--bg-2` | |
| Card surface / inset tile | `--panel` / `--panel-2` | Panels use a `--panel` → `--bg-2` gradient with `--depth`. |
| Depth | `--depth` | Inset top highlight plus soft drop shadow. On every panel-like surface (panel, board, console, offer spec, process flow, closing cards). |
| Text / secondary / labels | `--fg` / `--muted` / `--muted-2` | `--muted-2` is the dimmest text allowed (AA on every surface). |
| Hairlines | `--line-soft` < `--line` < `--line-strong` | Section borders, card borders, hover borders. |
| The accent | `--accent`, `--accent-hover`, `rgba(var(--accent-rgb), a)` | **Green is rationed.** It goes on the primary button, the hero headline highlight (`.hl`), the hero engagement board, the key figure in each case card (first metric), the results-console headline figure, the selected offer gauge, impact numbers, eyebrows, the brand mark and the focus ring. Chips, step numbers, links and bullets stay neutral. `--accent-ink` for text on green. |
| Type families | `--font-display` (Space Grotesk), `--font-body` (Inter), `--font-mono` (JetBrains Mono) | Self-hosted in `fonts/` via `fonts.css`. |
| Headline sizes | `.display-xl` (h1 only), `.display-l` (section h2), `.display-m` (split-block h2) | In `typography.css`. Weight 500, tight tracking. |
| Mono labels | `--label-xs/sm/md` + `--track-tight/mid/wide` | **Sentence case**, never uppercase. Each label picks one size and one tracking from this set. Mono is for meta and figures. |
| Shape | `--radius` (10px, controls), `--radius-md` (14px, inset tiles), `--radius-lg` (18px, panels), `--radius-pill` | |
| Layout | `--max` (1240px), `--gutter` | `.shell` centres content; `section()` gives vertical rhythm (`size: 'tight'` for dense bands). |
| Motion | `--ease`, `.reveal` | Fade-and-rise reveal on scroll. Motion is allowed where it explains something: the engagement board steps its plan card along, stats count up, the process line fills and a marker runs along it, charts grow in on tab switch. Hover is a surface step; press scales to .98. All of it is off under reduced motion. |

## Motifs → where they live

| Motif | Implementation |
|---|---|
| Corner tick (the signature) | `.panel--tick::before` (primitive **panel**) on case cards, plus `.hero-visual::before`. Only on the two colour moments: do not add it to other cards |
| Mono eyebrow (green, no rule) | `.eyebrow` (`eyebrow()`), always above a display heading |
| Numbered items 01, 02 | `.idx` (practice card), `.n` in service-row / steps / method / values |
| Category tag chip | `.tag-chip` (`tagChip()`): sentence-case mono, neutral hairline pill |
| Big metric numerals | `.m-num` (case card), `.hv-proof b` (hero visual), `.impact-cell .num` (impact strip) |
| Joined cells (1px hairline grid) | `.joined` utility in `layout.css`: method, steps, case-metrics, hv-proof |
| Dashed placeholder | **No component yet** (the old unused `.quote` class was removed). Testimonial placeholders are regular `testimonial()` cards with placeholder text. If you need a missing-content box, add a `placeholder` primitive (dashed `--line` border, `--muted-2` mono text) rather than an inline style. Never fake content. |

## Polish rules (unslop pass and Home redesign, 2026-12)

- Headlines end without a full stop; paragraphs keep theirs.
- Display headings weight 500; never 700+ (the brand wordmark is the exception).
- Don't group everything in threes. Vary counts and shapes; show things working (board, console, flow) rather than describing them in matching cards.
- Copy talks to the reader ("What's stuck on your side?"), not about the company. No taglines.
- Brand idea: Ascian is a lighthouse for stuck ideas. Light is the metaphor (the process line is a beam, the CTA has a lighthouse, "Now" glows like a lamp). Use it sparingly; no new claims.
- The site presents an organisation, not a person: no founder photo. The founder is named only in About's leadership section and the footer line.
- Animated diagrams must be logically consistent at every frame (the board's card, rail, timing and outputs always agree).
- One primary button per view: the header "Book a call" is the ghost variant so the hero CTA leads.
- No decorative backgrounds (the hero grid was removed) and no fake-live motion (the hero dot is static).
- Three case cards: two up, the third spans the row (`.case-grid--3`, applied automatically by `caseGrid`).

## Choosing a component

| You need… | Use | Not |
|---|---|---|
| A section title | `sectionHead({ eyebrow, title, side? })` | a bare `<h2>` |
| The page's h1 | `pageHero()` (interior) or `hero()` (home only) | a second h1 anywhere |
| A row of buttons | `actions(buttons, { align })` | hand-written `.btn` groups |
| Client results, interactive (Home) | `resultsConsole({ items: caseList })`: tabs, headline figure, KPIs, chart from `headline` + `shifts` / `bars` / `note` in `content/cases.js` | |
| A client result card | `caseCard()` / `caseGrid()` with data from `content/cases.js` | new metric markup |
| Offers, interactive (Home) | `offerPicker({ offers })`: week-scale gauges + spec sheet (`weeks`, `who` in `content/offers.js`) | |
| An offer row | `serviceRow()` (numbered rows) with `content/offers.js` | `serviceCard()` |
| A resource / status card | `serviceCard()` (pill label + key/value footer; unused since Insights was removed) | |
| Practice area teaser | `practiceCard()` / `practiceGrid()` | |
| The engagement process as an infographic | `processFlow({ steps: process })` with `content/process.js` | |
| Steps with durations and bullets | `steps()` (3 items; no page uses it now) | `method()` |
| Short labelled sequence or roles (4 items) | `method()` | |
| Capability or feature list (4 up) | `capabilityGrid()` | |
| Commitments / values (5 up) | `values()` | |
| Copy beside a picture or form | `featureSplit({ left: featureCopy(), right: featureFigure() \| contactForm() })` | |
| Big numbers in a bar | `impactStrip()` | |
| Names as chips | `logoWall()`; logos as images: `trustBand()` | |
| Home hero visual | `engagementBoard({ columns, steps, start })`: one card walks the phases; rail and output tiles follow (`site.js`) | `heroVisual()` (kept, unused) |
| Hero company figures | `hero({ proof })` row under the buttons; counts up once | figures inside the board |
| The company's arc (Home close, About story) | `companyTimeline({ stops: companyStops })` from `content/company.js`; `logos` optional | a founder photo or founder card |
| Slim closing ask | `ctaStrip({ title, text, buttons })` (Home) | |
| The lighthouse motif | `lighthouse({ beam? })`: line-drawn tower, lit lamp; `beam` adds a turning wedge (parent sets `--lh-x/--lh-y`). Used in the process kicker and the CTA strip | stock lighthouse imagery |
| Closing call to action | `ctaBand()` (interior pages; Contact has none) | |
| Tabs | any `[data-tabs]` with `role=tab` buttons and server-rendered panels; `site.js` wires clicks and arrow keys | |
| Q&A | `faq()` (one open at a time; behaviour in `src/scripts/site.js`) | |

## Page map

| Page | Sections in order (keys of `sections`) |
|---|---|
| home (`index.html`) | hero (engagement board) → logos → results (console) → offers (picker, `.band`) → process (flow) → close (company timeline + CTA strip) |
| services | hero → offers (`#growth`, rows `#diagnostic` `#sprint` `#build`) → method → community → ai → faq → cta |
| work | hero → impact → cases → wall → testimonials → cta |
| about | hero → story (company timeline + logos) → leadership → values → cta |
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
    page_services[services]
    page_work[work]
  end
  brand(brand)
  button(button)
  capability_card(capability-card)
  case_card(case-card)
  company_timeline(company-timeline)
  contact_form(contact-form)
  cta_band(cta-band)
  engagement_board(engagement-board)
  eyebrow(eyebrow)
  faq(faq)
  feature_split(feature-split)
  hero(hero)
  hero_visual(hero-visual)
  impact_strip(impact-strip)
  lighthouse(lighthouse)
  logo_wall(logo-wall)
  method(method)
  offer_picker(offer-picker)
  page_hero(page-hero)
  panel(panel)
  practice_card(practice-card)
  process_flow(process-flow)
  results_console(results-console)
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
  company_timeline --> button
  company_timeline --> eyebrow
  company_timeline --> lighthouse
  cta_band --> button
  cta_band --> eyebrow
  cta_band --> section
  feature_split --> eyebrow
  hero --> button
  hero --> eyebrow
  hero_visual --> eyebrow
  offer_picker --> button
  page --> site_footer
  page --> site_header
  page_about --> company_timeline
  page_about --> cta_band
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
  page_home --> company_timeline
  page_home --> engagement_board
  page_home --> hero
  page_home --> offer_picker
  page_home --> process_flow
  page_home --> results_console
  page_home --> section
  page_home --> section_head
  page_home --> trust_band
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
  process_flow --> lighthouse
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
| **button** (component)<br>`src/components/button`<br>`button()` `actions()` | `.btn` `.btn-primary` `.btn-ghost` `.actions` `.actions--center` | — | via company-timeline<br>via cta-band<br>via hero<br>via offer-picker<br>via page-hero<br>via site-header | yes |
| **capability-card** (component)<br>`src/components/capability-card`<br>`capabilityCard()` `capabilityGrid()` | `.caps` `.capability-card` | — | services/ai | yes |
| **case-card** (component)<br>`src/components/case-card`<br>`caseCard()` `caseGrid()` | `.case-grid` `.case-card` `.case-top` `.case-logo` `.case-kicker` `.case-metrics` `.case-grid--3` | eyebrow | services/community<br>work/cases | yes |
| **company-timeline** (component)<br>`src/components/company-timeline`<br>`companyTimeline()` `ctaStrip()` | `.ctl` `.ctl-head` `.ctl-track` `.ctl-when` `.ctl-foot` `.ctl-logos` `.cta-strip` | eyebrow, button, lighthouse | about/story<br>home/close | yes |
| **contact-form** (component)<br>`src/components/contact-form`<br>`contactForm()` | `.contact-form` | — | contact/reach | yes |
| **cta-band** (component)<br>`src/components/cta-band`<br>`ctaBand()` | `.cta` `.cta-email` | eyebrow, button, section | about/cta<br>services/cta<br>work/cta | yes |
| **engagement-board** (component)<br>`src/components/engagement-board`<br>`engagementBoard()` | `.eboard-stage` `.eboard` `.eboard-rail` `.eboard-col` `.eboard-head` `.eboard-live` `.eboard-cols` `.eboard-col-h` `.eboard-card` `.eboard-out` | — | home/hero | yes |
| **eyebrow** (component)<br>`src/components/eyebrow`<br>`eyebrow()` `tag()` | — | — | via case-card<br>via company-timeline<br>via cta-band<br>via feature-split<br>via hero<br>via hero-visual<br>via page-hero<br>via section-head | yes |
| **faq** (component)<br>`src/components/faq`<br>`faq()` | `.faq` `.faq-item` `.faq-q` `.faq-a` | — | services/faq | yes |
| **feature-split** (component)<br>`src/components/feature-split`<br>`featureSplit()` `featureCopy()` `featureFigure()` | `.feature-split` `.feature-split-copy` `.feature-split-fig` `.feature-split-cap` | eyebrow | contact/reach | yes |
| **hero** (component)<br>`src/components/hero`<br>`hero()` | `.hero` `.hero-inner` `.hero-head` `.hero-floor` `.hero-proof` | eyebrow, button | home/hero | yes |
| **hero-visual** (component)<br>`src/components/hero-visual`<br>`heroVisual()` | `.hero-grid` `.hero-visual` `.hv-head` `.hv-dot` `.hv-track` `.hv-n` `.hv-state` `.hv-proof` | eyebrow | — | yes |
| **impact-strip** (component)<br>`src/components/impact-strip`<br>`impactStrip()` | `.impact` `.impact-cell` | — | work/impact | yes |
| **lighthouse** (component)<br>`src/components/lighthouse`<br>`lighthouse()` | `.lh` `.lh-beam` | — | via company-timeline<br>via process-flow | yes |
| **logo-wall** (component)<br>`src/components/logo-wall`<br>`logoWall()` | `.wall` | — | work/wall | yes |
| **method** (component)<br>`src/components/method`<br>`method()` | `.method` `.method-step` | — | about/leadership<br>services/method | yes |
| **offer-picker** (component)<br>`src/components/offer-picker`<br>`offerPicker()` | `.offers` `.offers-scale` `.offers-list` `.offers-t` `.offers-d` `.offers-g` `.offers-spec` `.offers-spec-k` | button | home/offers | yes |
| **page-hero** (component)<br>`src/components/page-hero`<br>`pageHero()` | `.page-hero` | eyebrow, button | about/hero<br>contact/hero<br>services/hero<br>work/hero | yes |
| **panel** (component)<br>`src/components/panel`<br>`panel()` | `.panel` `.panel--tick` | — | — | yes |
| **practice-card** (component)<br>`src/components/practice-card`<br>`practiceCard()` `practiceGrid()` | `.practice-grid` `.practice-card` `.practice-card-head` | tag-chip | — | yes |
| **process-flow** (component)<br>`src/components/process-flow`<br>`processFlow()` | `.pflow` `.pflow-lanes` `.pflow-node` `.pflow-icon` `.pflow-when` `.pflow-runner` `.pflow-kicker` `.pflow-foot` `.pflow-aside` | lighthouse | home/process | yes |
| **results-console** (component)<br>`src/components/results-console`<br>`resultsConsole()` | `.rconsole` `.rconsole-list` `.rconsole-panel` `.rconsole-head` `.rconsole-story` `.rconsole-headline` `.rconsole-kpis` `.rconsole-chart` `.rconsole-chart-h` `.rconsole-bars` `.rconsole-note` | — | home/results | yes |
| **section** (component)<br>`src/components/section`<br>`section()` | — | — | about/leadership<br>about/story<br>about/values<br>contact/reach<br>home/close<br>home/offers<br>home/process<br>home/results<br>services/ai<br>services/community<br>services/faq<br>services/method<br>services/offers<br>work/cases<br>work/impact<br>work/testimonials<br>work/wall<br>via cta-band | yes |
| **section-head** (component)<br>`src/components/section-head`<br>`sectionHead()` | `.sec-head` | eyebrow | about/leadership<br>about/values<br>home/offers<br>home/process<br>home/results<br>services/ai<br>services/community<br>services/faq<br>services/method<br>services/offers<br>work/testimonials<br>work/wall | yes |
| **service-card** (component)<br>`src/components/service-card`<br>`serviceCard()` `serviceGrid()` | `.service-grid` `.service-card` | — | — | yes |
| **service-row** (component)<br>`src/components/service-row`<br>`serviceRow()` `serviceList()` | `.svc-list` `.svc-row` `.svc-cta` | tag-chip | services/offers | yes |
| **steps** (component)<br>`src/components/steps`<br>`steps()` | `.steps` `.step` | — | — | yes |
| **tag-chip** (component)<br>`src/components/tag-chip`<br>`tagChip()` | `.tag-chip` | — | via practice-card<br>via service-row | yes |
| **testimonial** (component)<br>`src/components/testimonial`<br>`testimonial()` `testimonialGrid()` | `.tst-grid` `.tst` | — | work/testimonials | yes |
| **trust-band** (component)<br>`src/components/trust-band`<br>`trustBand()` | `.trust` `.trust-inner` `.trust-marks` `.trust-logos` | — | home/logos | yes |
| **values** (component)<br>`src/components/values`<br>`values()` | `.values` `.value` | — | about/values | yes |
| **page** (shell)<br>`src/shells/page`<br>`pageFrame()` `pageDocument()` | — | site-header, site-footer | every page | **missing** |
| **site-footer** (shell)<br>`src/shells/site-footer`<br>`siteFooter()` | `.site-footer` `.footer-grid` `.footer-brand` `.footer-col` `.footer-base` | brand | every page<br>via page | **missing** |
| **site-header** (shell)<br>`src/shells/site-header`<br>`siteHeader()` | `.site-header` `.nav-inner` `.nav-links` `.nav-cta` `.nav-toggle` | brand, button | every page<br>via page | **missing** |

### Global styles (`src/styles/`)

| File | Defines |
|---|---|
| `base.css` | `*` `html` `body` `body::before` `body::after` `.skip-link` `.skip-link:focus` `p` `a` `:focus-visible` `.skip-link:focus-visible` |
| `layout.css` | `.shell` `.section` `.section--tight` `.joined` `.band` `.band::before` |
| `motion.css` | `.reveal` `.reveal.in` `*` `*::before` `*::after` `html` `.pflow-runner` `.hero-floor::before` `.eboard` `.eboard::before` `.eboard-col::after` `.eboard-stage:hover` |
| `tokens.css` | `:root` |
| `typography.css` | `h1` `h2` `h3` `h4` `.display-xl` `.display-l` `.display-m` `.eyebrow` `.lede` `.hl` `.tag` `.link` `.link:hover` |

### Tokens

| Token | Value | Read by |
|---|---|---|
| `--bg` | `#090b0e` | company-timeline, engagement-board, offer-picker, process-flow, results-console, site-header |
| `--bg-2` | `#0f1217` | company-timeline, contact-form, engagement-board, hero-visual, impact-strip, logo-wall, offer-picker, panel, process-flow, results-console, site-header |
| `--panel` | `#151922` | button, company-timeline, engagement-board, faq, feature-split, hero-visual, offer-picker, panel, process-flow, results-console, service-row, values |
| `--panel-2` | `#1b202b` | engagement-board, offer-picker, panel, process-flow, results-console, service-row, testimonial |
| `--fg` | `#eef0ee` | button, case-card, contact-form, engagement-board, faq, feature-split, hero, lighthouse, logo-wall, practice-card, process-flow, results-console, service-card, service-row, testimonial, site-header |
| `--muted` | `#98a0ab` | brand, button, capability-card, case-card, company-timeline, contact-form, cta-band, engagement-board, faq, feature-split, hero, hero-visual, impact-strip, logo-wall, method, offer-picker, practice-card, process-flow, results-console, section-head, service-card, service-row, steps, tag-chip, trust-band, values, site-footer, site-header |
| `--muted-2` | `#868e9b` | case-card, contact-form, engagement-board, hero-visual, method, offer-picker, practice-card, process-flow, results-console, service-row, steps, testimonial, trust-band, values, site-footer |
| `--line` | `#232833` | company-timeline, contact-form, engagement-board, faq, feature-split, hero, hero-visual, impact-strip, logo-wall, offer-picker, panel, process-flow, results-console, service-card, service-row, testimonial, values, site-footer, site-header |
| `--line-soft` | `#1b1f29` | hero-visual, page-hero, trust-band, site-footer, site-header |
| `--line-strong` | `#333c4c` | button, company-timeline, engagement-board, logo-wall, offer-picker, panel, process-flow, results-console, service-row, tag-chip, values |
| `--accent` | `#4a9a4c` | case-card, company-timeline, contact-form, engagement-board, hero, hero-visual, impact-strip, lighthouse, offer-picker, panel, process-flow, results-console, testimonial, site-footer, site-header |
| `--accent-rgb` | `74, 154, 76` | button, company-timeline, hero, lighthouse, offer-picker, process-flow |
| `--accent-fill` | `#2f7a33` | button |
| `--accent-hover` | `#3b823e` | button |
| `--accent-border` | `rgba(var(--accent-rgb), .35)` | company-timeline, engagement-board, offer-picker, process-flow |
| `--accent-dim` | `#226f28` | globals only |
| `--brand-deep` | `#3b823e` | globals only |
| `--accent-ink` | `#ffffff` | button |
| `--font-display` | `'Space Grotesk', system-ui, sans-serif` | brand, case-card, faq, hero, hero-visual, impact-strip, offer-picker, results-console, service-row, testimonial |
| `--font-body` | `'Inter', system-ui, sans-serif` | button, contact-form |
| `--font-mono` | `'JetBrains Mono', ui-monospace, monospace` | capability-card, case-card, company-timeline, contact-form, cta-band, engagement-board, faq, feature-split, hero-visual, impact-strip, logo-wall, method, offer-picker, practice-card, process-flow, results-console, service-card, service-row, steps, tag-chip, testimonial, trust-band, values, site-footer, site-header |
| `--label-xs` | `12px` | case-card, engagement-board, hero-visual, steps, tag-chip |
| `--label-sm` | `12px` | case-card, company-timeline, contact-form, engagement-board, feature-split, offer-picker, process-flow, results-console, service-card, testimonial, trust-band, site-footer |
| `--label-md` | `13px` | contact-form, impact-strip, practice-card, service-row |
| `--track-tight` | `0` | case-card, contact-form, practice-card, service-row, testimonial |
| `--track-mid` | `.01em` | feature-split, hero-visual, impact-strip, service-card, steps, tag-chip |
| `--track-wide` | `.02em` | case-card, trust-band, site-footer |
| `--radius` | `10px` | button, contact-form, faq, feature-split, hero-visual, impact-strip, logo-wall, results-console, service-row, values, site-header |
| `--radius-md` | `14px` | engagement-board, results-console |
| `--radius-lg` | `18px` | company-timeline, engagement-board, offer-picker, panel, process-flow, results-console |
| `--radius-sm` | `3px` | case-card, hero-visual |
| `--radius-pill` | `20px` | service-card, tag-chip |
| `--gutter` | `clamp(20px, 4vw, 56px)` | site-header |
| `--max` | `1240px` | globals only |
| `--ease` | `cubic-bezier(.2, .7, .2, 1)` | button, company-timeline, engagement-board, faq, hero, logo-wall, offer-picker, panel, process-flow, results-console, service-row, values, site-header |
| `--shadow` | `0 30px 60px -30px rgba(0, 0, 0, .6)` | hero-visual |
| `--depth` | `0 1px 0 rgba(255, 255, 255, .05) inset, 0 30px 60px -30px rgba(0, 0, 0, .7)` | company-timeline, engagement-board, offer-picker, panel, process-flow, results-console |
<!-- graph:end -->
