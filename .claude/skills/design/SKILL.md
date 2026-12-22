---
name: design
description: Entry point for any design work on the Ascian Solutions site — creating, editing, restyling or exploring a page, section or component. Routes to design-baseline, design-review, design-ideate and design-translate, and holds the rules they share. Use before touching src/ for anything visual.
---

# Design (family entry point)

Four sub-skills, run in this order. Each one leaves files the next one reads, so work can stop and resume across sessions and agents.

| Step | Skill | Input | Output |
|---|---|---|---|
| 1 | `design-baseline` | a target (page or section) | `design/baselines/<slug>/` (frozen snapshot, screenshots, `baseline.md`) + story `Baselines/<slug>` |
| 2 | `design-review` | the baseline | `design/baselines/<slug>/review.md` (findings with ids, keep / fix / explore) |
| 3 | `design-ideate` | baseline + review + the user's prompt or style reference | `design/explorations/<slug>/round-NN/` → a variants gallery published as a design artifact; iterate in rounds |
| 4 | `design-translate` | the picked variant | changes in `src/` (tokens, components, pages, stories), refreshed baseline, updated `DESIGN-SYSTEM.md`, decision record |

Routing:
- "Make / redesign / restyle / explore X" → start at 1 (skip to 3 if a baseline for X exists and is not stale).
- "Review X" or "what's wrong with X" → 1 if no baseline, then 2.
- "Give me variants / try style Y" → 3 (needs 1 and ideally 2).
- "Go with v2" / "ship it" → 4.
- A small fix with no visual decision (a typo, a broken link) needs none of this: edit `src/` and run `npm run build`.

## First touch, every time

1. Read `DESIGN-SYSTEM.md` (repo root): the graph of tokens, components, shells and pages. It tells you what exists and where before you open a story.
2. Read `reference/brief.md` (this folder): product, voice and brand rules. **The brief wins** over taste, trends and the reference style.
3. Only then open stories (`npm run storybook`) or source files.

## Shared rules

- **Refinement preserves; redesign replaces.** A refinement keeps identity, copy, behaviour and everything out of scope. A redesign may replace the look, but never the facts: copy, metrics, client names, links and the contact email are content, not style. Ask before changing any of them.
- **Never invent content.** No new metrics, clients, testimonials, credentials or prices. Placeholders stay placeholders (dashed boxes, "coming soon").
- **Voice.** Client-facing copy is "we" / "Ascian Solutions". The founder appears only in About/Leadership, the Home founder block and the footer "Led by" line.
- **One source of truth.** `src/` is the code; root `*.html`, `styles.css`, `script.js` are generated (`npm run build`; `npm run check` must pass). Never hand-edit generated files.
- **Tokens before values.** Colours, fonts, radii and label styles come from `src/styles/tokens.css`. A new value goes into tokens first, with a name.
- **Reuse before create.** Check the graph for an existing component or variant prop before adding a component. A new component needs `.js`, `.css`, `.stories.js`, an entry in `scripts/css-order.js` and a node in `DESIGN-SYSTEM.md`.
- **Accessibility floor.** AA contrast, one h1 per page, visible focus, labelled controls, alt text, no horizontal overflow at 390 / 834 / 1440, `prefers-reduced-motion` respected. `node scripts/audit.mjs <target>` checks most of it.
- **Self-hosted only.** The shipped site makes no external font or CDN requests. Exploration variants may use Google Fonts; translate self-hosts anything that ships.
- **Public repo.** Nothing private, no secrets, no client data beyond what the site already publishes.

## Tooling

| Command | What it does |
|---|---|
| `npm run build` / `npm run check` | Generate the site from `src/` / fail if generated files drift |
| `npm run storybook` / `npm run build-storybook` | Storybook dev server / static build |
| `node scripts/shots.mjs [--filter id] [--out dir]` | Check every story renders; optional screenshots |
| `node scripts/standalone.mjs <target> [--inline] [--out f]` | One self-contained HTML document of a target |
| `node scripts/baseline.mjs <slug> --target <target>` | Freeze a baseline (`--refresh` to re-take after translate) |
| `node scripts/audit.mjs <target> \| --file f.html` | axe-core, contrast per text node, overflow, h1, alt, external requests |
| `node scripts/explore.mjs <round dir>` | Build the variants gallery for a round |

Targets: `page:<home|services|work|about|insights|contact>` or `section:<page>/<section>` (section names are the keys of `sections` in `src/pages/<page>.js`).

References in this folder: `reference/brief.md`, `reference/craft-checklist.md` (review rubric), `reference/variant-format.md` (round.json).
