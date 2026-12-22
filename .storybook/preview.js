import '../fonts.css';
import '../src/styles/index.css';
import { initSite } from '../src/scripts/site.js';

/** Turn a story's HTML string into a live element and attach site behaviour (menu, FAQ, reveal). */
const live = (storyFn, ctx) => {
  const out = storyFn();
  if (typeof out !== 'string') return out;
  const el = document.createElement('div');
  el.innerHTML = out;
  // Reveal immediately in stories (scroll-in animation is a page concern).
  queueMicrotask(() => initSite(el, { revealAll: true }));
  return el;
};

/** Components sit inside the page shell width with breathing room; sections/pages render full-bleed. */
const frame = (storyFn, ctx) => {
  const out = storyFn();
  if (ctx.parameters.layout === 'fullscreen' || typeof out !== 'string') return out;
  return `<div class="shell" style="padding:48px var(--gutter)">${out}</div>`;
};

export default {
  decorators: [frame, live],
  parameters: {
    layout: 'fullscreen',
    backgrounds: { disable: true },
    options: { storySort: { order: ['Start here', 'Foundations', 'Primitives', 'Components', 'Shells', 'Sections', 'Pages', 'Baselines'] } },
    a11y: { test: 'todo' },
    viewport: {
      options: {
        mobile: { name: 'Mobile 390', styles: { width: '390px', height: '844px' } },
        tablet: { name: 'Tablet 834', styles: { width: '834px', height: '1112px' } },
        desktop: { name: 'Desktop 1440', styles: { width: '1440px', height: '900px' } },
      },
    },
  },
  tags: ['autodocs'],
};
