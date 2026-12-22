## 2026-12-22: Dark logo green instead of neon

- **Context:** the owner asked to move away from the neon green `#88c425` to the dark green of the original logo.
- **Decision:** the green has two roles.
  - `--accent` `#4a9a4c` is for green text, lines and dots. It is the logo arrow green `#3b823e` lifted just enough to pass AA as small text on ink; the logo green itself is 4.2:1.
  - `--accent-fill` `#2f7a33` is for buttons, with white text (5.3:1); the hover is the logo arrow green.
  - The emblem on dark uses the logo greens (outer ring `#2b7a30`, arrow `#3b823e`) with a light inner ring.
  - The green-tinted surfaces (hot card, CTA strip) moved from olive to true green.
- **Rationale:** it keeps the logo's own colour while every label stays readable.

## 2026-12-22: Real logo and green, Insights removed, lighthouse motif

- **Context:** the owner asked for the actual Ascian logo and colours, for the Insights page to go, and for the lighthouse concept to run through the page.
- **Decision:**
  - Logo: the Ascian emblem (ring and returning arrow) with an "ASCIAN SOLUTIONS" wordmark. It was traced to SVG from the original site's 114px icon, in an on-dark version and the original-colour version.
  - Accent: lime is replaced by the original brand green `#88c425`. The emblem greens `#3b823e` and `#226f28` and the ring charcoal `#3e3f43` are recorded in the brief.
  - Insights: the page, the nav link and the footer Resources column are removed.
  - Lighthouse (round 5, option B):
    - the process line is a glowing beam, with a pulse of light and the kicker "Every step lit before you take it";
    - the CTA strip has a lighthouse with a turning beam, and its line adds "We'll help you see the way through";
    - the timeline's "Now" stop glows.
- **Consequences:**
  - An original vector logo file would still be better than the trace; this is listed as pending in the brief.
  - `serviceCard` has no page any more and is kept in Storybook.

## 2026-12-22: Hero B, a coherent board, and a company close

- **Context:** the owner asked for more depth and motion in the hero, called the board illogical, rejected four founder-photo treatments and asked for the site to read as an agency, not a founder.
- **Decision:**
  - Hero B: the board hovers over a moving grid floor, with a light sweep, flowing connectors and a word-by-word headline entrance.
  - The board now follows one engagement. A single card moves through problem, cause, written plan, build and handover; column timings, the rail and the output tiles agree at every step. The company figures moved to a proof row under the buttons.
  - The founder card and the About portrait are replaced by a company timeline (2013, product years, relaunch, now). Home ends with a CTA strip. The `closing` component was removed.
  - "Taking new engagements" was left out, since it is not an existing claim.
- **Consequences:** `assets/portrait.jpg` is no longer used on any page. The founder appears only in About's leadership section and the footer.

## 2026-12-22: Home redesign, concept B "control room"

- **Context:** the owner rejected the polished home as still robotic and template-like. Their asks:
  - stop grouping everything in threes;
  - more conversation, motion, texture and depth;
  - drop the practice-areas section and the taglines;
  - a simpler hero;
  - better proof;
  - stronger offers and process, the process as an infographic, more dashboard.
- **Decision:** two concepts were compared side by side (`design/explorations/home-redesign/round-01`). The owner picked B, refined in round 02, and it is now built into `src/`:
  - new components: engagement-board, results-console, offer-picker, process-flow and closing (founder card + CTA panel);
  - Home reduced to six sections: hero → logos → results → offers → process → close;
  - global tokens moved to B: deeper ink, gradient panels with `--depth`, radii 10/14/18, display weight 500, Inter buttons, lime eyebrows, dot field and grain;
  - the "Think AI. Think Ascian." quote and the "Solving problems since 2013" footer tagline removed;
  - every figure comes from the existing case and offer content (no new claims).
- **Rationale:** the proof and the process are the product. Showing them working, as a board, a console and a flow, reads as an operation rather than a brochure.
- **Consequences:**
  - `practiceGrid`, `heroVisual` and `steps` are no longer used on any page; they are kept in Storybook.
  - Interior pages inherit the new surfaces through tokens, but their layouts are unchanged; they are a candidate for the same treatment.

## 2026-12-22: unslop polish pass

- **Context:** an unslop audit (heydamir/unslop) of the home page found light slop:
  - lime used on nearly everything;
  - uppercase tracked labels throughout;
  - 700-weight headlines ending in full stops;
  - a pulsing "live" dot and a decorative grid behind the hero;
  - an orphan third case card;
  - uneven section gaps;
  - near-invisible service numerals;
  - the corner tick on every card.
- **Decision:** polish mode, keeping the brand palette, fonts, layout and copy.
  - Lime is rationed to the primary button, the hero (headline highlight and engagement panel), the key figure in each case card, impact numbers, the brand mark and the focus ring.
  - Labels are sentence case and headings use weight 600 with no closing full stop.
  - The corner tick appears only on case cards and the hero panel.
  - The pulse and the grid are removed, panels no longer lift on hover, and the header CTA uses the ghost style.
  - Three case cards sit two up, with the third spanning the row.
  - Section padding is reduced to `clamp(56px, 7vw, 104px)`.
  - Existing bugs fixed along the way: the trust band ignored the page gutter on mobile, and the case metric cells were cramped on mobile.
- **Rationale:** the screen read as a template because colour and emphasis were spread over the chrome. Concentrating them on the two content moments makes the proof and the hero panel carry the page.
- **Consequences:** applies site-wide because the components are shared. Baseline `home-polish` holds the before. Run `npm run baseline -- home-polish --refresh` after merge.
