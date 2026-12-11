export type Link = {name: string; url: string};

export type Project = {
  image: string;
  name: string;
  summary: string;
  role: string;
  year: string;
  tags: string[];
  links: Link[];
};

export type Job = {
  role: string;
  company: string;
  date: string;
  summary: string;
  highlights?: string[];
};

export const site = {
  name: "Ben Wasonga",
  role: "Senior Frontend Engineer · Nairobi",
  headline: "Interfaces that feel alive.",
  blurb:
    "I ship resilient React and Next.js products — headless CMS, community platforms, and teaching complex ideas clearly.",
  resume:
    "https://drive.google.com/file/d/17cLscsRbXPHNCms1XqNkOZi65qSampa0/view?usp=sharing",
  hero: "/assets/images/hero.jpg",
  email: "bmwasonga@gmail.com",
  phone: "+254701598106",
  social: [
    {name: "GitHub", url: "https://github.com/bmwasonga"},
    {name: "LinkedIn", url: "https://www.linkedin.com/in/benwasonga/"},
    {name: "Behance", url: "https://www.behance.net/benwasonga"},
    {name: "X", url: "https://twitter.com/ItsWasonga"},
  ],
};

export const projects: Project[] = [
  {
    image: "/assets/images/gonasi-cover.jpg",
    name: "Gonasi",
    role: "Frontend product engineering",
    year: "2024",
    tags: ["React", "Next.js", "Supabase"],
    summary:
      "Interactive course builder for guided learning. Product UI for lessons, progress, and Supabase-backed student journeys.",
    links: [{name: "Visit", url: "https://www.gonasi.com/"}],
  },
  {
    image: "/assets/images/reactdevske-cover.jpg",
    name: "ReactDevsKe",
    role: "Community platform",
    year: "2021 – Present",
    tags: ["React", "Next.js", "Community"],
    summary:
      "Home for React Developer Community Kenya — meetups, learning paths, and RenderCon Kenya energy.",
    links: [
      {
        name: "GitHub",
        url: "https://github.com/bmwasonga/reactdevske-website",
      },
      {
        name: "Community",
        url: "https://kommunity.com/reactjs-developer-community-kenya-reactdevske",
      },
    ],
  },
  {
    image: "/assets/images/socks-cover.jpg",
    name: "Socks World",
    role: "Full-stack experiment",
    year: "2021",
    tags: ["React", "MongoDB", "Stripe"],
    summary:
      "Commerce experiment exploring catalog UX, cart flow, and Stripe checkout.",
    links: [
      {name: "Code", url: "https://github.com/bmwasonga/socks-world"},
    ],
  },
];

export const experience: Job[] = [
  {
    role: "Senior Frontend Engineer",
    company: "SilverBirch Studios",
    date: "2025 – Present",
    summary: "Remote product frontend for React and Next.js applications.",
    highlights: [
      "Ship accessible UI with React, Next.js, and Tailwind",
      "REST/GraphQL integrations with Redux Toolkit and RTK Query",
      "Quality automation with Selenium, Cucumber, and Gherkin",
    ],
  },
  {
    role: "Community Organizer & Frontend Developer",
    company: "ReactDevsKe",
    date: "2021 – Present",
    summary:
      "Co-lead for East Africa’s React community — meetups, mentoring, RenderCon Kenya.",
    highlights: [
      "Grew membership and weekly community rituals",
      "Workshops and learning spaces across Kenya",
    ],
  },
  {
    role: "Technical Support Engineer",
    company: "Storyblok",
    date: "2022 – 2024",
    summary: "Enterprise headless CMS support across web, API, and SaaS.",
    highlights: [
      "Owned support end-to-end against SLAs",
      "Helped clients ship with React, Next.js, and Astro",
    ],
  },
  {
    role: "Earlier frontend roles",
    company: "Marathon · Sokoplace · FicLin",
    date: "2021 – 2022",
    summary:
      "Nairobi product frontend — including a React → Next.js + TypeScript migration at FicLin.",
  },
];

export const craft = {
  points: [
    "Fast, accessible apps with React, Next.js, TypeScript, and Tailwind",
    "State and data with Redux Toolkit, RTK Query, REST, and GraphQL",
    "Headless CMS (Storyblok) across React, Next.js, and Astro",
    "Community leadership for ReactDevsKe and RenderCon Kenya",
  ],
  stack: [
    "TypeScript",
    "React",
    "Next.js",
    "Node.js",
    "Tailwind",
    "GraphQL",
    "Storyblok",
    "Docker",
  ],
};

export const writing = [
  {
    label: "Behance",
    url: "https://www.behance.net/benwasonga",
    description: "Visual case studies and selected product work.",
  },
  {
    label: "Hashnode",
    url: "https://wasonga.hashnode.dev/",
    description: "Long-form posts as ideas land.",
  },
  {
    label: "LinkedIn",
    url: "https://www.linkedin.com/in/benwasonga/",
    description: "Community updates and product reflections.",
  },
  {
    label: "RenderCon",
    url: "https://rendercon.org/",
    description: "East Africa’s community-first React conference.",
  },
];
