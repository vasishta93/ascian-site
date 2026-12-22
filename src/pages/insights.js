import { pageHero } from '../components/page-hero/page-hero.js';
import { section } from '../components/section/section.js';
import { serviceGrid } from '../components/service-card/service-card.js';
import { ctaBand } from '../components/cta-band/cta-band.js';

export const meta = {
  file: 'insights.html',
  active: 'insights',
  title: 'Insights — Ascian Solutions',
  description: 'Playbooks and resources from Ascian Solutions — building with AI, shared.',
};

const soon = { key: 'Status', value: 'coming soon' };

export const sections = {
  hero: () => pageHero({
    eyebrow: 'Insights', title: 'Building with AI,<br><span class="hl">shared.</span>',
    lede: "What we've built, why we built it, and how you can start. Playbooks and field guides.",
  }),
  resources: () => section({ body: serviceGrid([
    { label: 'Playbook', title: 'Build your first MVP with AI', meta: soon,
      text: 'A practical 26-slide field guide to finding the right problem, scoping the experiment, choosing tools, building safely and learning from real users.' },
    { label: 'Services', title: 'AI Automation Services', meta: soon,
      text: 'Practical AI and automation for marketing and operations — the starting point for commissioning a build.' },
    { label: 'Writing', title: 'Field notes', meta: soon,
      text: 'Short notes on growth, community and systems — published as we build.' },
  ]) }),
  cta: () => ctaBand({
    eyebrow: 'Want the playbook?', title: 'Start building with AI.',
    buttons: [{ label: 'Book a call', href: 'contact.html', arrow: true }],
  }),
};

export const main = () => Object.values(sections).map((s) => s()).join('\n');
