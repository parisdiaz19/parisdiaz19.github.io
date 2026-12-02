/**
 * All site copy lives here so the components stay purely structural.
 * Text is carried over verbatim from the original single-file site.
 */

export const site = {
  name: "Paris Diaz",
  email: "parisdiaz719@gmail.com",
  github: "https://github.com/parisdiaz19",
  linkedin: "https://www.linkedin.com/in/parisdiaz/",
  location: "Hackensack, NJ · NYC",
  copyrightYear: 2026,
  /** Path relative to public/, like the case study media. */
  resume: "media/Paris_Diaz_Resume_2026.pdf",
};

export const navLinks = [
  { label: "Experience", href: "#experience" },
  { label: "Work", href: "#work" },
  { label: "Skills and Tools", href: "#skills" },
];

export const hero = {
  // The headline is split into three parts so <em> can wrap the emphasised word.
  headlineBefore: "From sheet music to",
  headlineEmphasis: "style sheets",
  headlineAfter: ".",
  sub: "I'm Paris, a frontend engineer with nearly 6 years of experience building for the web, most recently at Nestlé Nespresso SA, where I work on the storefront and its design system in React and TypeScript. Before code I trained as a violinist and music teacher in the public school system.",
  primaryCta: "Get in touch",
  secondaryCta: "See selected work",
};

export const marqueeItems = [
  "React",
  "TypeScript",
  "GSAP",
  "Design Systems",
  "styled-components",
  "NX Monorepos",
  "Accessibility",
  "Vite",
  "Testing Library",
  "E-commerce",
];

export interface CaseStudy {
  /** URL fragment for linking straight to this project, e.g. "/#vertuo-world". */
  id: string;
  /** Two lines shown in the left column, e.g. client and discipline. */
  kicker: [string, string];
  title: string;
  body: string;
  tags: string[];
  /** Public page where the work can be seen in production. */
  link?: { href: string; label: string };
  /** Short muted looping clip shown under the write-up. Files live in public/media. */
  media?: CaseStudyMedia;
}

export interface CaseStudyMedia {
  /** Path relative to public/, e.g. "media/vertuo-world.mp4" */
  src: string;
  /** Optional still frame shown before playback and for reduced-motion users. */
  poster?: string;
  /** Plain-language description for screen readers. */
  alt: string;
}

export const caseStudies: CaseStudy[] = [
  {
    kicker: ["Nestlé Nespresso SA", "Motion & interaction"],
    id: "vertuo-world",
    title: "Vertuo World",
    body: "Nespresso's immersive showcase for the Vertuo system. I built its centerpiece, the Machine Discovery carousel: a winged carousel of compact machine cards where any slide morphs into a fullscreen detail view using GSAP Flip, shipped with a custom Safari scroll-restoration fix and full keyboard support. I also assisted with the Hero and collaboration section of the page.",
    tags: [
      "React",
      "TypeScript",
      "GSAP",
      "Design Architecture",
      "Accessibility",
    ],
    link: {
      href: "https://www.nespresso.com/us/en/explore-vertuo-technology",
      label: "See it live on nespresso.com",
    },
    media: {
      src: "media/vertuo-world.mp4",
      poster: "media/vertuo-world.jpg",
      alt: "Screen recording of the Machine Discovery carousel in Vertuo World.",
    },
  },
  {
    kicker: ["Nestlé Nespresso SA", "Product architecture"],
    id: "quickview-tray",
    title: "QuickView Tray System",
    body: "Built a provider-driven quick-view tray that lets shoppers configure products — colors, images, accessories — without leaving the listing page. Context-based architecture with composable sub-components that other teams extended without touching core logic.",
    tags: [
      "React",
      "TypeScript",
      "React Context",
      "Compound components",
      "E-commerce UX",
    ],
    link: {
      href: "https://www.nespresso.com/us/en/vertuo-coffee-machines",
      label: "See it live on the machine listing page",
    },
    media: {
      src: "media/machine-listing-page.mp4",
      poster: "media/machine-listing-page.jpg",
      alt: "Screen recording of the QuickView tray on the Nespresso machine listing page.",
    },
  },
  {
    kicker: ["Nestlé Nespresso SA", "Personalization & conversion"],
    id: "cross-sell",
    title: "CrossSell Carousel",
    body: "Replaced the legacy carousel on the Coffee listing pages with a personalized cross-sell experience. Cards adapt to what they're selling (coffees, accessories, or single-variant machines) and are built entirely from design-system components. Recommendations come from Dynamic Yield API, with a CMS-driven fallback so merchandising can update product placement without a code deployment. Add-to-cart clicks rose 15% after launch.",
    tags: [
      "React",
      "TypeScript",
      "Design Systems",
      "Personalization",
      "CMS integration",
      "E-commerce UX",
    ],
    link: {
      href: "https://www.nespresso.com/us/en/vertuo-coffee-pods",
      label: "See it live on the coffee listing page",
    },
    media: {
      src: "media/cross-sell.mp4",
      poster: "media/cross-sell.png",
      alt: "Screen recording of the cross-sell carousel on the Nespresso coffee listing page, scrolling through recommended coffees and accessories and adding one to the bag.",
    },
  },
  {
    kicker: ["Nestlé Nespresso SA", "Storefront & performance"],
    id: "homepage",
    title: "Homepage",
    body: "The forefront of the Nespresso US storefront and its highest-traffic page. I built and maintained its sections on top of the shared design system, composing layouts from responsive Box primitives instead of one-off stylesheets, so merchandising can refresh campaigns without layout regressions. I used Core Web Vitals and bundle analysis to keep the page fast as content changed, added structured data for search, and held every section to WCAG 2.1 AA with full keyboard and screen-reader support.",
    tags: [
      "React",
      "TypeScript",
      "Design Systems",
      "Core Web Vitals",
      "Structured Data",
      "Accessibility",
    ],
    link: {
      href: "https://www.nespresso.com/us/en/",
      label: "See it live on the homepage",
    },
    media: {
      src: "media/homepage-showcase.mp4",
      poster: "media/homepage.png",
      alt: "Screen recording scrolling through the Nespresso US homepage, from the hero through the product and campaign sections.",
    },
  },
];

export interface SkillGroup {
  heading: string;
  items: string[];
}

export const skillGroups: SkillGroup[] = [
  {
    heading: "Core",
    items: [
      "React/TypeScript",
      "React Context",
      "styled-components / CSS architecture",
      "Vite, NX monorepos",
      "Server-side rendering (SSR)",
      "Design systems & component APIs",
      "Violin!",
    ],
  },
  {
    heading: "Craft",
    items: [
      "GSAP & interaction design",
      "Accessibility (ARIA patterns)",
      "Testing (Jest, Testing Library)",
      "Performance & SEO/AEO/GEO",
      "Design Architecture",
      "Claude (AI assistant)",
    ],
  },
  {
    heading: "Context",
    items: [
      "High-traffic e-commerce",
      "Multi-app monorepo delivery",
      "Cross-team platform work",
      "CI/CD & release automation",
    ],
  },
];

export interface Job {
  role: string;
  org: string;
  bullets: string[];
}

export const jobs: Job[] = [
  {
    role: "Frontend Software Engineer",
    org: "Nestlé Nespresso SA — Digital Commerce Web Development · Jun 2024 – Present",
    bullets: [
      "Built a personalized cross-sell carousel showcasing machines and accessories on Coffee product listing pages (PLPs), increasing add-to-cart clicks by 15%; added a CMS fallback for no-deploy updates.",
      "Built the shared product card customers use to shop across all PLPs, plus design-system components with compile-time palette checks using TypeScript discriminated unions.",
      "Ran Optimizely A/B tests and compared results with conversion tracking in Google Tag Manager, including an auto-replenish product-card test that drove 10% more subscribers.",
      "Developed and owned the GSAP Flip Machine Discovery carousel for Vertuo World and delivered the 2025 Weeknd × Nespresso interactive experience, both viewed by millions of customers.",
      "Contributed to server-side rendering (SSR) of storefront pages, helping reduce load time by 40%, render content faster, and improve SEO results.",
      "Contributed to the JavaScript-to-TypeScript migration of the React monorepo and helped introduce automated testing to a codebase with no tests; suite now runs 3,000+ Jest and React Testing Library tests with 90%+ coverage across shared components, atoms, and hooks.",
      "Partnered with UI/UX designers to refine Figma designs and turn them into production pages, including the homepage and the coffee, machine, and accessories PLPs.",
      "Improved shared components to meet WCAG 2.1 AA, with WAI-ARIA keyboard and screen-reader support.",
    ],
  },
  {
    role: "Enterprise Frontend Developer",
    org: "Scorpion · Valencia, CA (Remote) · Jan 2021 – Jun 2024",
    bullets: [
      "Cut load times by 45% across client pages (Google PageSpeed) through lazy loading, jQuery removal, JavaScript minification, and stylesheet optimization, contributing to 15% more leads and contact form submissions.",
      "Maintained about 50 responsive client websites, building React and Next.js components in a proprietary React-based CMS and using them to build out client pages.",
      "Partnered with the Integrations team to connect CMS components to SQL-backed services, using an in-house language to fetch SQL data and render it in JSX.",
    ],
  },
];

export const contact = {
  heading: "Let's talk",
  blurb:
    "I'm looking for a team that values engineering craft in the frontend — where polish, accessibility, and developer experience are features, not afterthoughts.",
};
