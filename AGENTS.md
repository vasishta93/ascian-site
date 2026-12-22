# Agent instructions: Ascian Solutions site

Public repository; GitHub Pages serves the repo root from `main`. Never commit secrets, private notes or client data beyond what the site already shows.

## Orientation (read in this order)
1. `DESIGN-SYSTEM.md`: the graph of tokens, components, shells and pages, and how they relate. **First touch point for any design or UI work**, before opening stories or source.
2. `.claude/skills/design/reference/brief.md`: content, voice and brand rules. The brief wins.
3. For design work, follow the design skill family in `.claude/skills/`: `design` (entry point) → `design-baseline` → `design-review` → `design-ideate` → `design-translate`. Agents without skill support: read those `SKILL.md` files and follow them as instructions.

## How the code works
- `src/` is the source of truth. Components: `src/components/<name>/<name>.{js,css,stories.js}`. Shells: `src/shells/`. Pages: `src/pages/<page>.js` (`meta`, `sections`, `main`). Shared facts: `src/content/`.
- `npm run build` generates the root `*.html`, `styles.css`, `script.js` and the generated stories. **Never edit generated files.** `npm run check` fails if they are stale: run it before committing.
- `npm run storybook` shows every primitive, component, shell, section and page, rendered by the same functions the build uses.
- Design tooling: `scripts/{baseline,audit,explore,standalone,shots}.mjs` (see `.claude/skills/design/SKILL.md`).

## Rules
- Do not change copy, metrics, client names, links or the contact email unless asked. Never invent metrics, clients, testimonials or prices (pricing is enquiry-only).
- Client-facing copy says "we" / "Ascian Solutions".
- Tokens before raw values; reuse components before adding new ones. A new component needs `.js`, `.css`, `.stories.js`, an entry in `scripts/css-order.js` and a node in `DESIGN-SYSTEM.md`.
- AA contrast, one h1 per page, visible focus, no horizontal overflow at 390 / 834 / 1440, reduced motion respected.
- The shipped site makes no external requests (fonts are self-hosted).
- Work on a branch; `main` is live.

## Subagents
When delegating, include: "Read AGENTS.md and DESIGN-SYSTEM.md first. Do not edit generated files; run npm run build && npm run check before finishing."
