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
  resume: "../../public/media/Paris_Diaz_Resume_2026.pdf",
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
  sub: "I'm Paris, a frontend engineer with 6+ years of experience building for the web, most recently at Nespresso USA, where I work on the storefront and its design system in React and TypeScript. Before code I trained as a violinist and music teacher, and the habits carried over: practice the hard parts slowly, sweat the timing, and make it look effortless on the day. I care about interfaces that are fast, accessible, and tested, so the people who rely on them never have to think about them.",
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
    kicker: ["Nespresso USA", "Motion & interaction"],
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
    kicker: ["Nespresso USA", "Product architecture"],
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
    kicker: ["Nespresso USA", "Personalization & conversion"],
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
    kicker: ["Nespresso USA", "Storefront & performance"],
    title: "Homepage",
    body: "The forefront of Nespresso USA and the highest-traffic page. I built and maintained its sections on top of the shared design system, composing layouts from responsive Box primitives instead of one-off stylesheets, so merchandising can refresh campaigns without layout regressions. I used Core Web Vitals and bundle analysis to keep the page fast as content changed, added structured data for search, and held every section to WCAG 2.1 AA with full keyboard and screen-reader support.",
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
    role: "Frontend Engineer",
    org: "Nespresso USA (Nestlé) — Digital Commerce Web Development · July 2024 – Present",
    bullets: [
      "Owned the JavaScript-to-TypeScript migration of the NX monorepo in 2025 and established Jest and React Testing Library as the testing standard; the suite now runs 3,000+ passing tests with 90%+ coverage across shared components, atoms, and hooks.",
      "Designed and built core design-system components used on every US storefront page, including a Box primitive that accepts any CSS property as a responsive prop, letting developers style at every breakpoint without separate stylesheets, and a compile-time color gate using TypeScript discriminated unions that blocks invalid palette usage before code ships.",
      "Developed and owned the GSAP Flip-powered Machine Discovery carousel at the center of the Vertuo World campaign and delivered the 2025 Weeknd × Nespresso interactive experience, both viewed by millions of customers.",
      "Built and launched the cross-sell carousel on the Coffee listing pages, replacing the legacy carousel with personalized product recommendations and a CMS-driven fallback that lets teams update product placement without code deployments, increasing add-to-cart clicks by 15%.",
      "Improved accessibility of shared components in the monorepo to meet WCAG 2.1 AA, following WAI-ARIA patterns for correct keyboard and screen-reader behavior.",
      "Ran Optimizely A/B experiments on high-traffic product pages with exposure tracking through Google Tag Manager, including an auto-replenish subscription test on the product card that drove 10% more subscribers; used Core Web Vitals and bundle analysis to guide performance work.",
    ],
  },
  {
    role: "Enterprise Web Developer",
    org: "Scorpion · Remote (Santa Clarita, CA) · Jan 2021 – Jun 2024",
    bullets: [
      "Cut page load times by 45% and raised Google PageSpeed scores through lazy loading, jQuery removal, JavaScript minification, and stylesheet optimization.",
      "Maintained a portfolio of about 50 responsive client websites, building React and Next.js components in the company's proprietary React-based CMS from client requests, and managed DNS for client domains.",
      "Partnered with the Integrations team to connect CMS components to SQL-backed services, and turned design and marketing concepts into production sites.",
      "Wrote weekly SQL queries against client-site databases to extract and deliver customer data to clients.",
    ],
  },
];

export const contact = {
  heading: "Let's talk",
  blurb:
    "I'm looking for a team that values engineering craft in the frontend — where polish, accessibility, and developer experience are features, not afterthoughts.",
};
