// How an engagement runs, from first call to handover. Durations come from the standard offers.
export const process = [
  { icon: 'call', when: 'Day 1', title: 'A 20-minute call', text: 'Free. You tell us where it is stuck. We tell you straight whether we can help.',
    items: ['Honest fit check', "What's stuck, and why", 'A straight answer on next steps'] },
  { icon: 'plan', when: 'Week 1', title: 'Diagnostic and scope', text: "A written plan before any build: what we'll do, when, and what you'll own.",
    items: ['Audience, channels and tools mapped', '90-day plan and priorities', 'Scope and timeline in writing'] },
  { icon: 'build', when: 'Weeks 2–4+', title: 'Build in your accounts', text: 'We build the agreed campaign or system where it will live, with you in the loop.',
    items: ['Sprint or AI/automation build', 'Live in your accounts'] },
  { icon: 'keep', when: 'Handover', title: 'Yours to keep', text: 'Documented and handed over. No lock-in, no black box.',
    items: ['Documented', 'You own it'] },
];
