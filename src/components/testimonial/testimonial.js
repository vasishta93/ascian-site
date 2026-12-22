import { html } from '../../lib/html.js';

/** Testimonial card: quote, avatar (initial or glyph), name and role. Placeholders until real quotes exist. */
export const testimonial = ({ quote, name, role, avatar = '✦' }) => html`<div class="panel tst reveal">
  <blockquote>${quote}</blockquote>
  <div class="who">
    <span class="avatar">${avatar}</span>
    <div><div class="name">${name}</div><div class="role">${role}</div></div>
  </div>
</div>`;

export const testimonialGrid = (items) => html`<div class="tst-grid">${items.map(testimonial)}</div>`;
