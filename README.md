# Ascian Solutions site

Static site for Ascian Solutions, served by GitHub Pages from the repo root. The pages are generated from a small design system in `src/`.

```bash
npm install
npm run build            # src/ → *.html, styles.css, script.js
npm run check            # fails if generated files are stale
npm run storybook        # browse foundations, components, shells, sections, pages
```

- Map of the design system: [`DESIGN-SYSTEM.md`](DESIGN-SYSTEM.md)
- Instructions for agents: [`AGENTS.md`](AGENTS.md)
- Design workflow (baseline → review → ideate → translate): `.claude/skills/design*/`
