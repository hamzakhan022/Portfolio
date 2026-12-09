/**
 * Home-page copy that isn't project-specific.
 */

export const hero = {
  /** The problem, in one line. */
  headline: { before: 'Hours of manual admin, turned into ', emphasis: 'minutes', after: '.' },
  subline:
    'I’m Hamza, a full-stack engineer. I build the reporting, accounting, POS and distribution systems businesses run on, and the bots that do the repetitive parts unattended.',
  /** The single before/after shown beside the headline. Links to its case study. */
  story: {
    label: 'Weekly flash report',
    project: 'MCA Orbit',
    slug: 'orbit',
    before: 60,
    after: 5,
    unit: 'min',
    caption: 'What used to be an hour of copy-paste every week is now a five-minute check.',
  },
};

/** Tools shown in the scrolling strip under the numbers. */
export const stackMarquee = [
  'Next.js',
  'React',
  'TypeScript',
  'Python',
  'FastAPI',
  'PostgreSQL',
  'Prisma',
  'Supabase',
  'Playwright',
  'Claude API',
  'OpenAI',
  'Gmail API',
  'Tailwind',
  'Vercel',
  'IndexedDB',
  'Service workers',
];

export interface ProofItem {
  /** Rendered as-is for screen readers and when JS is off. */
  display: string;
  countTo?: number;
  prefix?: string;
  suffix?: string;
  label: string;
}

export const proof: ProofItem[] = [
  { display: '20–25', label: 'companies run their weekly reporting on MCA Orbit' },
  { display: '950+', countTo: 950, suffix: '+', label: 'supplier invoices delivered by my bots, each exactly once' },
  { display: '1,000+', countTo: 1000, suffix: '+', label: 'automated tests across my three main platforms' },
];

export const principles = [
  {
    title: 'Own it end to end',
    body: 'I take a system from the first requirements conversation to production support. On Orbit, MCA Pro and RestoCore I’m the only developer, so nothing gets lost in a hand-off.',
  },
  {
    title: 'Test before it ships',
    body: 'Playwright and Jest suites cover the flows that touch money and deadlines, so a release never depends on someone remembering to click through.',
  },
  {
    title: 'Numbers to the paisa',
    body: 'Totals, costing, tax and GP are calculated in code, with explicit rules for the awkward cases. When AI is involved, it explains; the code does the maths.',
  },
  {
    title: 'Built to run unattended',
    body: 'Bots and sync jobs are designed to crash, restart and carry on without doing anything twice. Nobody should have to babysit them.',
  },
];

export interface ExperienceItem {
  when: string;
  org: string;
  role: string;
  body?: string;
}

export const experience: ExperienceItem[] = [
  {
    when: '2024 – present',
    org: 'MCA Global',
    role: 'Full-Stack Engineer · remote, UK firm',
    body: 'Sole developer of the firm’s internal platforms and automation, from first requirements conversation to production support.',
  },
  {
    when: '2025 – present',
    org: 'Freelance & own products',
    role: 'Founder and developer',
    body: 'My own SaaS products and client builds, including RestoCore and the pharma distribution system.',
  },
  {
    when: '2024',
    org: 'National IT Board (NITB)',
    role: 'Web Developer Intern',
  },
  {
    when: '2021 – 2025',
    org: 'Air University',
    role: 'BS Software Engineering',
  },
];
