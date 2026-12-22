import { html } from '../lib/html.js';
import { site } from '../content/site.js';
import { cases } from '../content/cases.js';
import { pageHero } from '../components/page-hero/page-hero.js';
import { section } from '../components/section/section.js';
import { sectionHead } from '../components/section-head/section-head.js';
import { impactStrip } from '../components/impact-strip/impact-strip.js';
import { caseGrid } from '../components/case-card/case-card.js';
import { logoWall } from '../components/logo-wall/logo-wall.js';
import { testimonialGrid } from '../components/testimonial/testimonial.js';
import { ctaBand } from '../components/cta-band/cta-band.js';

export const meta = {
  file: 'work.html',
  active: 'work',
  title: 'Work &amp; Results — Ascian Solutions',
  description: 'Client success stories from Ascian Solutions — outcomes across growth &amp; go-to-market, community &amp; events, and AI-powered work.',
};

const placeholder = { quote: 'Testimonial coming soon — a real client quote will appear here.', name: 'Client name', role: 'Founder · Company' };

export const sections = {
  hero: () => pageHero({
    eyebrow: 'Work &amp; results', title: 'Client success,<br><span class="hl">in numbers.</span>',
    lede: 'Six engagements across growth, community and events — built around understanding the audience and measuring what works.',
  }),
  impact: () => section({ size: 'tight', body: impactStrip([
    { num: '₹10.7L', label: 'Largest client sales result' }, { num: '500+', label: 'Members per community' },
    { num: '0 → 25+', label: 'Deals / month (one client)' }, { num: '571', label: 'Users in a 30-day launch' },
  ]) }),
  cases: () => section({ body: caseGrid(
    [cases.letsHang, cases.nurrish, cases.radian, cases.scalix, cases.bugasura, cases.rush], { showAi: true }) }),
  wall: () => section({ size: 'tight', body: html`${sectionHead({ eyebrow: "Who we've worked with", title: 'Teams and communities.' })}
    ${logoWall(['Rush by Kira', 'Scalix by LetsVenture', 'Bugasura', 'Nurrish', 'Radian Move', "Let's Hang",
      'The Mindsmyth', 'Successbrew', 'Body Café', 'GoNuts', 'Introbot', 'Helm of Eight'])}` }),
  testimonials: () => section({ id: 'testimonials', body: html`${sectionHead({
      eyebrow: 'Client voices', title: 'What they say.', side: 'Placeholder cards — drop in real quotes and photos when ready.' })}
    ${testimonialGrid([placeholder, placeholder])}` }),
  cta: () => ctaBand({
    eyebrow: 'Your turn', title: "Let's write your numbers.",
    lede: "Book a 20-minute fit call and tell us what's stuck. If we're not the right fit, we'll point you to what is.",
    buttons: [
      { label: 'Book a fit call', href: 'contact.html', arrow: true },
      { label: 'See the services', href: 'services.html', variant: 'ghost' },
    ],
    email: site.email,
  }),
};

export const main = () => Object.values(sections).map((s) => s()).join('\n');
