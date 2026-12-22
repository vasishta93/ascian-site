import { html } from '../lib/html.js';
import { pageHero } from '../components/page-hero/page-hero.js';
import { section } from '../components/section/section.js';
import { sectionHead } from '../components/section-head/section-head.js';
import { featureSplit, featureCopy, featureFigure } from '../components/feature-split/feature-split.js';
import { method } from '../components/method/method.js';
import { values } from '../components/values/values.js';
import { ctaBand } from '../components/cta-band/cta-band.js';

export const meta = {
  file: 'about.html',
  active: 'about',
  title: 'About — Ascian Solutions',
  description: 'Ascian Solutions was founded in 2013, paused, and relaunched as a services practice led by Vasishta Chary.',
};

export const sections = {
  hero: () => pageHero({
    eyebrow: 'About', title: 'Built in 2013.<br><span class="hl">Back to build.</span>',
    lede: 'Ascian Solutions was founded in Delhi NCR in 2013, went quiet for a few years, and is now relaunched as a services practice for founders and teams.',
  }),
  story: () => section({ body: featureSplit({
    left: featureCopy({ eyebrow: 'The story', title: 'Solving problems since 2013.', body: html`
      <p>Ascian began as a product-oriented company — building software across ecommerce, fashion and more, with a strong machine-learning team focused on NLP and computer vision.</p>
      <p>Today it's the practice through which its founder brings that same builder's mindset to client work: understand the audience, find the friction, build the system that moves things forward.</p>
      <p style="color:var(--muted); font-family:var(--font-mono); font-size:13px; letter-spacing:.06em;">“Think AI. Think Ascian.”</p>` }),
    right: featureFigure({ src: 'assets/portrait.jpg', alt: 'Portrait of Vasishta Chary', caption: 'Founded 2013 · Delhi NCR' }),
  }) }),
  leadership: () => section({ body: html`${sectionHead({
      eyebrow: 'Leadership', title: 'Led by Vasishta Chary.',
      side: "Founder, collaborator and enabler — building and running his own ventures while helping teams find what's holding them back." })}
    ${method([
      { n: 'Founder', title: 'Builds &amp; runs ventures', text: 'Has built startups since 2011 — where the systems he recommends get tested first.' },
      { n: 'Collaborator', title: 'Works alongside teams', text: "Finds what's holding progress back and builds the marketing and AI systems that move it." },
      { n: 'Enabler', title: 'Helps ideas get unstuck', text: 'Mentors founders and students so the next generation of ideas starts faster.' },
      { n: 'Since 2011', title: 'The long game', text: 'Slow first, build systems, then grow aggressively — the lesson behind every engagement.' },
    ])}` }),
  values: () => section({ id: 'values', body: html`${sectionHead({
      eyebrow: 'What we commit to', title: 'Five promises, in writing.', side: 'Every piece of work is measured against these.' })}
    ${values([
      { n: '01', title: 'Scope on the page', text: 'What we build is agreed with you first — before any work begins.' },
      { n: '02', title: 'Momentum, not noise', text: 'We deliver one step that works, then the next. No busywork.' },
      { n: '03', title: 'Human judgment, machine speed', text: 'The machine writes and organises; a person decides.' },
      { n: '04', title: 'Measure what works', text: "Every outcome is tracked, not assumed — that's the whole point." },
      { n: '05', title: 'Honest, even when we lose', text: "If we're not the right fit, we say so and point you to what is." },
    ])}` }),
  cta: () => ctaBand({
    eyebrow: 'Work with us', title: "Let's make it work.",
    buttons: [
      { label: 'Book a call', href: 'contact.html', arrow: true },
      { label: 'See the results', href: 'work.html', variant: 'ghost' },
    ],
  }),
};

export const main = () => Object.values(sections).map((s) => s()).join('\n');
