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
  /** A short paragraph shown when the role is selected: who the work was for, not a CV list. */
  overview: string;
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
    'Kye Buffery, Lead Developer at Lunar: complex web applications in Laravel, Next.js, React and TypeScript.',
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
  headline: ["Hi, I'm Kye!"],
  /** Each paragraph is a list of runs: plain strings, or `{ mark }` for a phrase underlined with the accent squiggle. */
  intro: [
    [
      'I build ',
      { mark: 'fast, resilient web apps' },
      ' across the stack, and work with clients to make sure they add ',
      { mark: 'real business value' },
      '.',
    ],
  ] as (string | { mark: string })[][],
  primaryCta: { href: '#work', label: 'See my work' },
  secondaryCta: { href: '#contact', label: 'Get in touch' },
  headLabel: 'Cartoon low-poly 3D head of Kye Buffery',
};

export const work = {
  heading: 'Featured work',
  intro: "",
  cards: [
    {
      id: 'travelwest',
      tag: 'Critical public service · High-availability',
      title: 'travelWEST website and apps',
      description:
        'Used by thousands of people every day, it combines real-time timetables, critical disruption APIs and live network map data. I led the rebuild on Next.js: mostly static pages kept current through Incremental Static Regeneration, backed by a Laravel API that handles data feed orchestration.',
      span: 4,
      tall: false,
      tone: 'ink',
      stat: { value: '100%', label: 'JP uptime since launch' },
      tech: ['Tech Lead', 'Next.js', 'Laravel', '20+ API integrations', 'WCAG 2.2 AA'],
      link: { href: 'https://lunar.build/projects/travelwest', label: 'Read the case study' },
    },
    {
      id: 'ap',
      tag: 'Laravel · Redis · Websockets · Associated Press',
      title: 'AP Verify and newsroom tools',
      description:
        "Three Laravel apps used across AP's global newsroom, including AP Verify, which brings 25+ third-party APIs into a comprehensive content verification platform.",
      span: 2,
      tone: 'paper',
      link: { href: 'https://lunar.build/projects/ap-verify', label: 'Read the case study' },
    },
    {
      id: 'heybroadband',
      tag: 'Ecommerce · Payment processing',
      title: 'Hey!Broadband',
      description:
        "I led our takeover of the full-fibre provider's Next.js and Strapi site, then the new work: GoCardless payment processing, One Touch Switch for customers changing provider, rebuilt coverage pages, and a multi-step checkout with funnel tracking to cut drop-off.",
      span: 2,
      tone: 'rust',
      link: { href: 'https://lunar.build/projects/heybroadband', label: 'Read the case study' },
    },
    {
      id: 'ai',
      tag: 'AI · Developer tooling',
      title: 'Working with AI',
      description:
        "I brought GitHub Copilot into Lunar in 2023 and have led our adoption of AI since. Today I run Claude in Docker AI sandboxes with strict network policies, and use MCP to connect it to our CMSs, bug reporting and ticketing. I've also raised test coverage and strengthened CI across our projects, so AI-generated code is checked automatically.",
      span: 2,
      tone: 'paper',
    },
    {
      id: 'nestival',
      tag: 'Freelance work',
      title: 'Nestival',
      description:
        "As a fully autonomous Lead Developer I like taking on freelance projects. My most recent build is Nestival, a showcase site for the biggest party in Pnomh Penh. It integrates the client's ticketing software and is built in Next.js and Typescript",
      span: 2,
      tone: 'ink',
      link: { href: 'https://nestival.org', label: 'Take a look' },
    },
  ] satisfies WorkCard[],
};

export const about = {
  heading: 'About',
  paragraphs: [
    "I'm a lead developer who works across a variety of tech stacks, and I enjoy everything from improving UX through to DevOps. I like building things people rely on, where speed and resilience actually matter.",
    "I took an unconventional route into software development: I taught myself first, then formalised my knowledge through a coding bootcamp in 2017. Within five years I'd gone from bootcamp graduate to lead developer.",
    "I've built strong technical skills along the way, but I don't just deliver isolated features. At Lunar, I work closely with clients to understand their needs, build long-standing relationships, and deliver solutions that add real business value.",
  ],
  skillsIntro:
    "I don't think specific languages and frameworks really matter these days, but for what it's worth, here's what I have experience with:",
  skills: [
    'TypeScript', 'React', 'Next.js', 'Laravel', 'MySQL', 'MongoDB',
    'Redis', 'Vue', 'Alpine.js', 'DevOps', 'Docker', 'Ansible', 'Cypress', 'Playwright', 'Vitest', 'PHPUnit', 'CI', 'AWS', 'Digital Ocean', 'Cloudflare', 'Vercel'
  ],
  timelineHeading: 'Timeline',
  timelineHint: 'Select a role to read more about it.',
};

export const jobs: Job[] = [
  {
    years: '2020 – now', dates: 'Jan 2020 – present · Remote', title: 'Lead Developer', org: 'Lunar',
    overview:
      "I lead development for Lunar's biggest clients. For travelWEST I led the rebuild of the website and Journey Planner, which has had 100% uptime since launch. For the Associated Press I built three Laravel apps used across its global newsroom, including AP Verify. I also work with OpenAthens and Gather Students, and own Lunar's travel product development.",
  },
  {
    years: '2019 – 2021', dates: 'Nov 2019 – Mar 2021 · Part-time', title: 'Coding Bootcamp Instructor', org: 'Develop Me',
    overview:
      'I taught HTML, CSS, JavaScript and React to four Develop Me cohorts, around 50 people moving into tech careers, on the same course I graduated from in 2017.',
  },
  {
    years: '2019 – 2020', dates: 'Jan 2019 – Jan 2020', title: 'Mid-Level Software Developer', org: 'Swoop Patagonia, Antarctica and Arctic',
    overview:
      "At Swoop I moved the Adventure Planner, the company's booking tool, to Laravel and React, and built the customer reviews app that fed UX improvements across the site.",
  },
  {
    years: '2018 – 2019', dates: 'Jan 2018 – Jan 2019', title: 'Developer', org: 'Lunar',
    overview:
      "My first role after the bootcamp: building projects for Lunar's clients across many languages and frameworks, and helping out as a teaching assistant at Develop Me, Lunar's partner company.",
  },
  {
    years: '2017', dates: '2017', title: 'Coding Fellowship', org: 'Develop Me Training',
    overview: 'An intensive 12-week, hands-on web development programme, finishing with a paid industry placement.',
  },
  {
    years: '2006 – 2008', dates: '2006 – 2008', title: 'BTEC National Diploma in IT', org: 'City of Bristol College',
    overview: 'Level 3 BTEC National Diploma in Information Technology.',
  },
];

export const testimonials = {
  heading: 'What people say',
  items: [
    {
      quote:
        "@Kye the travelWEST website and Journey Planner are looking and working great. It's really impressive to pull off such a big project so smoothly. Thanks for all of your hard work on this one.",
      attribution: 'Pete New, Founder of Lunar',
    },
    {
      quote:
        "As you know I've had a whirlwind of experiences with software developers and have found that @Kye has been the most capable, consistent and reliable of them all.",
      attribution: 'Charlie Earle, Founder of MyPlacement',
    },
    {
      quote: "@Kye built the website for Nestival, our event, and made the whole thing easy from start to finish. He understood what we were after straight away, kept us in the loop and delivered something we were proud to send people to. We honestly can't thank you enough.",
      attribution: 'Will Puckett, Owner of Nest Beach Club',
    },
  ] satisfies Testimonial[],
};

export const contact = {
  heading: "Let's talk",
  body: "Whether you're exploring a new idea or looking to improve an existing product, get in touch. ",
  form: {
    labels: { name: 'Name', email: 'Email', message: 'What are you building?' },
    submitLabel: 'Send message',
    sendingLabel: 'Sending…',
    successMessage: "Thanks, your message is on its way. I'll be in touch soon.",
    errorMessage: "Sorry, your message couldn't be sent. Please try again.",
  },
  socials: [
    { label: 'GitHub', href: 'https://github.com/KyeBuff' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/kye-buffery/' },
  ] satisfies Social[],
};

export const footer = {
  copyright: `© ${new Date().getFullYear()} Kye Buffery · Sandford, North Somerset`,
  accessibility: 'Built to WCAG 2.2 Level A.',
};

export const blog = {
  eyebrow: 'Writing',
  heading: 'Notes from building data-heavy web apps.',
  intro: 'Real-time feeds, integrations, testing and the tools in between, written up from real projects.',
  empty: 'The first posts are on their way.',
};
