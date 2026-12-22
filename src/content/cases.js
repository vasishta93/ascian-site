// The six client results. Metrics must come from the owner. Never invent numbers.
// `homeDesc` / metric `homeLabel` are where Home's copy differs from work.html (see drift report).
export const cases = {
  letsHang: {
    kicker: 'Growth &amp; GTM · Events', label: "Let's Hang", title: "Let's Hang",
    desc: 'Built an outbound go-to-market motion for B2B user acquisition and improved event conversion on the website.',
    ai: 'audience research, email personalisation and campaign analysis.',
    headline: { num: '$8 → $24', label: 'commission per event' },
    shifts: [{ label: 'Events created per day', from: 3, to: 10 }, { label: 'Commission per event ($)', from: 8, to: 24 }],
    metrics: [
      { num: '40%', small: '/ 9.6%', label: 'open / click rate' },
      { num: '20+', label: 'meetings per week' },
      { num: '3 → 10', label: 'events created / day' },
      { num: '$8 → $24', label: 'commission / event' },
    ],
  },
  nurrish: {
    kicker: 'Community · Fitness', logo: { src: 'assets/logo-nurrish.png', alt: 'Nurrish' }, title: 'Nurrish',
    desc: 'A 30-day launch campaign that activated the community and platform.',
    ai: 'community content, member segmentation and onboarding.',
    headline: { num: '571', label: 'users onboarded in 30 days' },
    bars: { title: 'Share of users', rows: [{ label: 'Paid users @ ₹500', pct: 50, value: '50%+' }, { label: 'Daily active users', pct: 70, value: '70%' }] },
    metrics: [
      { num: '571', label: 'users onboarded' },
      { num: '50%+', label: 'paid users @ ₹500' },
      { num: '~₹2L', label: 'revenue (30 days)', homeLabel: 'membership revenue' },
      { num: '70%', label: 'daily active users' },
    ],
  },
  radian: {
    kicker: 'Community · Health Tech', logo: { src: 'assets/logo-radian.png', alt: 'Radian Move' }, title: 'Radian Move',
    desc: 'Built the go-to-market strategy and a six-week B2B activation campaign that onboarded employees from partner organisations.',
    ai: 'organisation research, outreach and engagement analysis.',
    headline: { num: '500+', label: 'users from 8 partner organisations' },
    bars: { title: 'Share of users', rows: [{ label: 'Daily active users', pct: 46, value: '46%' }, { label: 'Revenue increase', pct: 36, value: '36%' }] },
    metrics: [
      { num: '8', label: 'organisations onboarded' },
      { num: '500+', label: 'users onboarded' },
      { num: '46%', label: 'daily active users' },
      { num: '36%', label: 'revenue increase' },
    ],
  },
  scalix: {
    kicker: 'Community · Founder ecosystem', logo: { src: 'assets/logo-scalix.png', alt: 'Scalix by LetsVenture' }, title: 'Scalix by LetsVenture',
    desc: 'Audited and launched a founder community in a 90-day engagement, built AI-first member communication automation, then handed it over to the team.',
    headline: { num: '500+', label: 'founders in the community' },
    note: '90 days from audit to handover, with member communication automated before the team took it over.',
    metrics: [
      { num: '500+', label: 'founders in community' },
      { num: '5', label: 'meetups, five cities' },
      { num: '~100', label: 'visitors / meetup' },
      { num: '10', label: 'workshops in 12 weeks' },
    ],
  },
  bugasura: {
    kicker: 'Community · SaaS', logo: { src: 'assets/logo-bugasura.png', alt: 'Bugasura' }, title: 'Bugasura',
    desc: 'Built a community and event-led go-to-market motion over six months.',
    ai: 'event planning, community content and lead follow-ups.',
    headline: { num: '0 → 25+', label: 'deals per month' },
    shifts: [{ label: 'Deals per month', from: 0, to: 25, plus: true }],
    metrics: [
      { num: '7', label: 'events in six months' },
      { num: '500+', label: 'members in community' },
      { num: '0 → 25+', label: 'deals per month' },
      { num: '~150', label: 'users onboarded' },
    ],
  },
  rush: {
    kicker: 'Brand &amp; Growth · Gaming apparel', logo: { src: 'assets/logo-rushbykira.png', alt: 'Rush by Kira' }, title: 'Rush by Kira',
    desc: 'Community activation, branding, positioning and growth marketing for a gaming apparel brand.',
    ai: 'brand positioning, content ideas and campaign analysis.',
    headline: { num: '₹10.72L', label: 'total sales, up 331%' },
    bars: { title: 'Growth over the engagement', rows: [{ label: 'Total sales', pct: 100, value: '+331%' }, { label: 'Orders', pct: 56, value: '+186%' }, { label: 'Average order value', pct: 14, value: '+47%' }] },
    metrics: [
      { num: '₹10.72L', label: 'total sales (+331%)' },
      { num: '504', label: 'orders (+186%)' },
      { num: '₹1,979', label: 'avg order value (+47%)' },
      { num: '79,009', label: 'website sessions' },
    ],
  },
};

/** All six in display order, with their key as id (results console). */
export const caseList = Object.entries(cases).map(([id, c]) => ({ id, ...c }));

/** Home variant: Home shows the label overrides. */
export const forHome = (c) => ({ ...c, metrics: c.metrics.map((m) => ({ ...m, label: m.homeLabel || m.label })) });
