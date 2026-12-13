/**
 * All of the site's copy lives here, so content changes never touch markup.
 * Mirrors the "Portfolio content matrix" sheet. Square-bracketed text such as
 * [X] is a placeholder still waiting for real numbers or quotes.
 */

export interface NavItem {
  href: string;
  label: string;
}

export interface WorkCard {
  id: string;
  tag: string;
  title: string;
  description: string;
  /** Layout: how many of the six grid columns the card spans, and its colour scheme. */
  span: 2 | 3 | 4 | 6;
  tall?: boolean;
  tone: 'ink' | 'paper' | 'rust';
  stat?: { value: string; label: string };
  tech?: string[];
  link?: { href: string; label: string };
}

export interface Job {
  years: string;
  dates: string;
  title: string;
  org: string;
  summary: string;
  points: string[];
}

export interface Testimonial {
  quote: string;
  attribution: string;
}

export interface Social {
  label: string;
  href: string;
}

export const site = {
  name: 'Kye Buffery',
  title: 'Kye Buffery — Lead Developer',
  description:
    'Kye Buffery, Lead Developer at Lunar Web Development: data-heavy web applications in Laravel, Next.js, React and TypeScript.',
  location: 'Sandford, North Somerset',
  email: 'kyebuffery14@gmail.com',
  /** The blog is phase 2: keep it out of the navigation until there are two or three posts. */
  showBlogInNav: false,
} as const;

export const nav: NavItem[] = [
  { href: '/#work', label: 'Case Studies' },
  { href: '/#about', label: 'About' },
  { href: '/#contact', label: 'Contact' },
];

export const blogNavItem: NavItem = { href: '/blog/', label: 'Blog' };

export const hero = {
  headline: { before: 'Trained on', emphasis: 'nine years', after: 'of production.' },
  intro:
    "I'm Kye, a Lead Developer at Lunar with over nine years of commercial experience architecting, developing and maintaining complex web applications in Laravel, Next.js, React and TypeScript, as well as content platforms in WordPress. I combine hands-on engineering with technical leadership: architecture decisions, code quality, project delivery and mentoring developers.",
  primaryCta: { href: '#work', label: 'See my work' },
  secondaryCta: { href: '#contact', label: 'Get in touch' },
  headLabel: 'Cartoon low-poly 3D head of Kye Buffery',
};

export const work = {
  heading: 'Featured work',
  intro: 'Real-time data, large API integrations and the architecture behind them.',
  cards: [
    {
      id: 'travelwest',
      tag: 'Real-time data · Re-architecture',
      title: 'travelWEST Journey Planner',
      description:
        'Used by thousands of people every day, it combines real-time timetables, critical disruption APIs and live network map data. I led the rebuild on Next.js 15: mostly static pages kept current through Incremental Static Regeneration, backed by a Laravel API that intercepts and caches every external feed.',
      span: 4,
      tall: true,
      tone: 'ink',
      stat: { value: '100%', label: 'uptime since launch' },
      tech: ['Next.js 15', 'ISR', 'Laravel caching API', 'Disruption APIs', 'Notifications', 'WCAG 2.2 AA'],
      link: { href: 'https://lunar.build/projects/travelwest', label: 'Read the case study' },
    },
    {
      id: 'ap',
      tag: 'Laravel apps & APIs · Associated Press',
      title: 'AP Verify and newsroom tools',
      description:
        "Three Laravel apps and APIs used across AP's global newsroom, including AP Verify, which brings 25+ third-party APIs into one real-time dashboard (Laravel TALL stack, Redis and websockets) so journalists can check social posts, photos and video.",
      span: 2,
      tone: 'paper',
      link: { href: 'https://verify.ap.org/', label: 'Visit AP Verify' },
    },
    {
      id: 'heybroadband',
      tag: 'Payments · Integrations · Maintenance',
      title: 'Hey!Broadband',
      description:
        "I led our takeover of the full-fibre provider's Next.js and Strapi site, then the new work: GoCardless payment processing, One Touch Switch for customers changing provider, rebuilt coverage pages, and a multi-step checkout with funnel tracking to cut drop-off.",
      span: 2,
      tone: 'rust',
      link: { href: 'https://lunar.build/projects/heybroadband', label: 'Read the case study' },
    },
    {
      id: 'lunar',
      tag: 'Engineering leadership · Lunar Web Development',
      title: 'Engineering standards at Lunar',
      description:
        "Introduced CI on GitHub Actions with Vitest, Playwright, TypeScript checks and Larastan, now running on travelWEST and the Lunar website with more projects to follow. Moved local development to Docker, saving [X] hours [per week / per new starter], and trained the whole development team on Next.js. I also own travel product development, which Lunar's strategy now centres on.",
      span: 3,
      tone: 'ink',
    },
    {
      id: 'ai',
      tag: 'AI · Developer tooling',
      title: 'Working with AI agents',
      description:
        'I build with AI coding agents every day, running several in parallel Git worktrees and isolated sandboxes so more work moves at once, with tests, static analysis and code review keeping the output honest.',
      span: 3,
      tone: 'paper',
    },
    {
      id: 'develop-me',
      tag: 'Teaching · 2019–2021',
      title: 'Develop Me bootcamp',
      description:
        'Taught HTML, CSS, JavaScript and React to four cohorts, around 50 people moving into tech careers, on the same course I graduated from in 2017.',
      span: 6,
      tone: 'paper',
    },
  ] satisfies WorkCard[],
};

export const about = {
  heading: 'About',
  paragraphs: [
    "I've led development at Lunar Web Development since 2020. I own our travel product development, which the agency now builds its strategy around, and take several projects at a time from requirements and architecture through sprint planning, code review and launch.",
    'Before code I spent five years in financial services, which is where I learned that reliability and clear communication matter more than clever tricks.',
    "Agency life means new clients, codebases and teams all the time. I've joined projects mid-flight, like taking over Hey!Broadband's site, and shipped alongside clients' own developers and partners such as GoCardless's integration team.",
  ],
  skills: [
    'TypeScript', 'PHP', 'React', 'Next.js', 'Laravel', 'Node.js', 'REST & GraphQL', 'MySQL / PostgreSQL',
    'Redis', 'AWS', 'DigitalOcean', 'Docker', 'Ansible', 'DDEV', 'GitHub Actions', 'Vitest', 'Playwright', 'Larastan',
  ],
  timelineHeading: 'Timeline',
  timelineHint: 'Select a role to read more about it.',
  backLabel: 'Back to overview',
};

export const jobs: Job[] = [
  {
    years: '2020 – now', dates: 'Jan 2020 – present · Remote', title: 'Lead Developer', org: 'Lunar Web Development Ltd',
    summary: 'Leading architecture, engineering standards and travel product development.',
    points: [
      'Own travel product development, which Lunar now builds its strategy around.',
      'Led the rebuild of the travelWEST Journey Planner on Next.js and Laravel, with 100% uptime since launch.',
      'Delivered three Laravel apps and APIs for the Associated Press newsroom, including AP Verify, which integrates 25+ third-party APIs.',
      'Introduced CI on GitHub Actions with Vitest, Playwright, TypeScript checks and Larastan: live on travelWEST and the Lunar website, with more projects to follow.',
      'Moved local development to Docker, saving [X] hours [per week / per new starter].',
      'Introduced Next.js at Lunar and trained the whole development team on it.',
      'Run delivery from requirements and architecture through backlog and sprint planning across several concurrent projects.',
    ],
  },
  {
    years: '2019 – 2021', dates: 'Nov 2019 – Mar 2021 · Part-time', title: 'Coding Bootcamp Instructor', org: 'Develop Me',
    summary: 'Teaching front-end development to career changers.',
    points: [
      'Taught HTML, CSS, JavaScript and React to four cohorts, around 50 students moving into tech careers.',
      'Ran live coding demonstrations, talking through the trade-offs of different approaches.',
      'Gave hands-on support during code challenges and adapted teaching to each learner.',
      'Wrote teaching materials for the syllabus and carried out student reviews.',
    ],
  },
  {
    years: '2019 – 2020', dates: 'Jan 2019 – Jan 2020', title: 'Mid-Level Software Developer', org: 'Swoop Patagonia, Antarctica and Arctic',
    summary: 'Rebuilding customer-facing booking tools.',
    points: [
      'Led the migration of the legacy Adventure Planner to Laravel and React, improving NPS and modernising booking.',
      'Built a customer feedback and reviews app in Laravel and React, feeding UX improvements across the site.',
      'Developed new features for the existing CMS and CRM, working with the product owner on requirements.',
      'Coached junior developers, reviewed code and provided out-of-hours support for critical services.',
    ],
  },
  {
    years: '2018 – 2019', dates: 'Jan 2018 – Jan 2019', title: 'Developer', org: 'Lunar Web Development Ltd',
    summary: 'Building agency projects across many stacks.',
    points: [
      'Built agency projects across a variety of languages and frameworks.',
      'Took part in backlog and sprint definition, and updated stakeholders on build progress.',
      'Supported Develop Me, Lunar’s partner company, as a teaching assistant on the bootcamp.',
    ],
  },
  {
    years: '2017', dates: '2017', title: 'Coding Fellowship', org: 'Develop Me Training',
    summary: 'Where the career change started.',
    points: [
      'An intensive 12-week, hands-on web development programme covering core technologies, tools and processes.',
      'Included a paid industry work placement.',
    ],
  },
  {
    years: '2006 – 2008', dates: '2006 – 2008', title: 'BTEC National Diploma in IT', org: 'City of Bristol College',
    summary: 'Level 3 qualification in Information Technology.',
    points: ['Level 3 BTEC National Diploma in Information Technology.'],
  },
];

export const testimonials = {
  heading: 'What people say',
  items: [
    {
      quote: "Everyone we have worked with at Lunar have showed great technical expertise… [rest of the quote from Lunar's travelWEST page]",
      attribution: 'Principal Transport Operations Officer, WECA',
    },
    { quote: '[Quote from a client contact, such as Hey!Broadband or Shaped By]', attribution: '[Name, role, company]' },
    { quote: '[Quote from a Lunar colleague or a developer you trained]', attribution: '[Name, role, company]' },
  ] satisfies Testimonial[],
};

export const contact = {
  heading: 'Got a system that needs building?',
  body: 'Tell me about the problem. I usually reply within a couple of working days.',
  socials: [
    { label: 'GitHub', href: 'https://github.com/KyeBuff' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/kye-buffery/' },
  ] satisfies Social[],
};

export const footer = {
  copyright: `© ${new Date().getFullYear()} Kye Buffery · Sandford, North Somerset`,
  accessibility: 'Built to WCAG 2.2 Level A. Motion can be paused at any time.',
};

export const blog = {
  eyebrow: 'Writing',
  heading: 'Notes from building data-heavy web apps.',
  intro: 'Real-time feeds, integrations, testing and the tools in between, written up from real projects.',
  empty: 'The first posts are on their way.',
};
