import { html } from '../lib/html.js';
import { site } from '../content/site.js';
import { cases, forHome } from '../content/cases.js';
import { offers } from '../content/offers.js';
import { hero } from '../components/hero/hero.js';
import { heroVisual } from '../components/hero-visual/hero-visual.js';
import { trustBand } from '../components/trust-band/trust-band.js';
import { section } from '../components/section/section.js';
import { sectionHead } from '../components/section-head/section-head.js';
import { practiceGrid } from '../components/practice-card/practice-card.js';
import { caseGrid } from '../components/case-card/case-card.js';
import { serviceList } from '../components/service-row/service-row.js';
import { steps } from '../components/steps/steps.js';
import { featureSplit, featureCopy, featureFigure } from '../components/feature-split/feature-split.js';
import { button } from '../components/button/button.js';
import { ctaBand } from '../components/cta-band/cta-band.js';

export const meta = {
  file: 'index.html',
  active: null,
  title: 'Ascian Solutions — We turn stuck ideas into working systems',
  description: 'Ascian Solutions helps founders and teams turn stuck ideas into working systems through marketing &amp; growth, community &amp; events, and practical AI &amp; automation.',
};

export const sections = {
  hero: () => hero({
    eyebrow: 'Ascian Solutions · Growth · Community · AI',
    title: 'Your idea is stuck. <span class="hl">We build what moves it.</span>',
    lede: 'A growth, community and AI practice for founders and teams. We find the friction, design the path and build the system in your accounts, documented and yours to keep.',
    buttons: [
      { label: 'Book a 20-minute fit call', href: 'contact.html', arrow: true },
      { label: 'See client results', href: 'work.html', variant: 'ghost' },
    ],
    visual: heroVisual({
      label: 'Live engagement', ariaLabel: 'How Ascian moves an idea forward',
      steps: [
        { n: '01', title: 'Idea', text: 'Stuck on audience, offer or channel', state: 'Mapped', status: 'done' },
        { n: '02', title: 'Friction', text: 'What is holding progress back', state: 'Found', status: 'done' },
        { n: '03', title: 'Path', text: '90-day plan, scope in writing', state: 'In progress', status: 'now' },
        { n: '04', title: 'System', text: 'Built in your accounts, handed over', state: 'Next' },
      ],
      proof: [
        { num: '25+', label: 'Communities built' }, { num: '10+', label: 'Teams worked with' },
        { num: '6', label: 'Client results' }, { num: '2013', label: 'Solving problems since' },
      ],
    }),
  }),
  trust: () => trustBand({
    label: 'Recognised &amp; trusted',
    items: ['Think AI. Think Ascian.', 'Solving problems since 2013'],
    logos: [
      { src: 'assets/logo-rushbykira.png', alt: 'Rush by Kira' }, { src: 'assets/logo-scalix.png', alt: 'Scalix by LetsVenture' },
      { src: 'assets/logo-bugasura.png', alt: 'Bugasura' }, { src: 'assets/logo-nurrish.png', alt: 'Nurrish' },
      { src: 'assets/logo-radian.png', alt: 'Radian Move' },
    ],
  }),
  practice: () => section({ id: 'practice', body: html`${sectionHead({
      eyebrow: 'What we do', title: 'Three practice areas, one outcome.',
      side: 'Every engagement is organised around finding friction and building the way forward — no matter the surface.' })}
    ${practiceGrid([
      { idx: '01', chip: 'Growth', title: 'Marketing &amp; Growth', href: 'services.html#growth',
        text: 'Go-to-market strategy, positioning, demand and outbound pipeline that turns a clear idea into a real market.' },
      { idx: '02', chip: 'Community', title: 'Community &amp; Events', href: 'services.html#community',
        text: 'Community design, activation and event-led GTM that builds audiences and turns participation into revenue.' },
      { idx: '03', chip: 'Automation', title: 'AI &amp; Automation', href: 'services.html#ai',
        text: 'Practical AI systems and workflows, built in your accounts — from campaigns to operations — that you own.' },
    ])}` }),
  results: () => section({ id: 'work', body: html`${sectionHead({
      eyebrow: 'Selected results', title: 'Proof, not promises.',
      side: 'A sample of outcomes across growth, community and events. <a href="work.html" style="color:var(--accent)">See the full set →</a>' })}
    ${caseGrid([cases.letsHang, cases.nurrish, cases.radian].map(forHome))}` }),
  services: () => section({ id: 'services', body: html`${sectionHead({
      eyebrow: 'How to engage', title: 'Three ways to move forward.',
      side: 'Start small with a diagnostic, or commission a build. Pricing is enquiry-only. <a href="services.html" style="color:var(--accent)">Full details →</a>' })}
    ${serviceList(offers.map((o) => ({ ...o, note: null, href: `services.html#${o.key}`, ctaText: `${o.duration} →` })))}` }),
  start: () => section({ id: 'start', body: html`${sectionHead({
      eyebrow: 'How we start', title: 'One conversation. Three steps.',
      side: 'The same simple path for every engagement — no build before a plan, no plan before a conversation.' })}
    ${steps([
      { n: '01', flag: 'Free · 20 min', title: 'Discovery call', text: 'A short conversation to find the right path for your idea before you commit anything.',
        bullets: ['Honest fit check', "What's stuck, and why", 'A straight answer on next steps'] },
      { n: '02', flag: '1 week', title: 'Diagnostic &amp; scope', text: "A written plan before any build — what we'll do, when, and what you'll own.",
        bullets: ['Audience, channels &amp; tools mapped', '90-day plan &amp; priorities', 'Scope and timeline in writing'] },
      { n: '03', flag: '3 weeks +', title: 'Build &amp; handover', text: 'We build the agreed campaign or system in your accounts, documented and handed over.',
        bullets: ['Sprint or AI/automation build', 'Live in your accounts', 'Documented, and you own it'] },
    ])}` }),
  founder: () => section({ id: 'founder', body: featureSplit({
    left: featureCopy({ eyebrow: 'Led by', title: 'Vasishta Chary,<br>founder &amp; collaborator.', body: html`
      <p>Since 2013, Vasishta has built startups, communities and operating systems — working as a founder, a collaborator alongside teams, and an enabler for the next generation of ideas.</p>
      <p>His experience is the engine behind Ascian Solutions: every engagement draws on the same systems he runs himself.</p>
      ${button({ label: 'About the practice', href: 'about.html', variant: 'ghost', arrow: true })}` }),
    right: featureFigure({ src: 'assets/portrait.jpg', alt: 'Portrait of Vasishta Chary, founder of Ascian Solutions', caption: 'Founder · Vasishta Chary' }),
  }) }),
  cta: () => ctaBand({
    eyebrow: 'Have something in mind?', title: "Let's make it work.",
    lede: "Have a marketing challenge or an idea for AI and automation? Book a 20-minute call — if we're not the right fit, we'll point you to what is.",
    buttons: [
      { label: 'Book a 20-minute fit call', href: 'contact.html', arrow: true },
      { label: 'Email us', href: `mailto:${site.email}`, variant: 'ghost' },
    ],
    email: site.email,
  }),
};

export const main = () => Object.values(sections).map((s) => s()).join('\n');
