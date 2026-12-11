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
  range: string;
  summary: string;
  highlights?: string[];
};

export const site = {
  name: "Ben Wasonga",
  first: "Ben",
  last: "Wasonga",
  role: "Senior Frontend Engineer · 5 years · Nairobi",
  headline: "Five years shipping interfaces that hold up in production.",
  blurb:
    "React and Next.js engineer with experience across product teams, enterprise CMS platforms, and community systems — from delivery to mentoring.",
  resume:
    "https://drive.google.com/file/d/17cLscsRbXPHNCms1XqNkOZi65qSampa0/view?usp=sharing",
  hero: "/assets/images/hero.jpg",
  email: "bmwasonga@gmail.com",
  phone: "+254701598106",
  social: [
    {name: "GitHub", url: "https://github.com/bmwasonga"},
    {name: "LinkedIn", url: "https://www.linkedin.com/in/benwasonga/"},
    {name: "X", url: "https://twitter.com/ItsWasonga"},
  ],
};

export const experience: Job[] = [
  {
    role: "Senior Frontend Engineer",
    company: "SilverBirch Studios",
    date: "2025",
    range: "Jan 2025 – Present",
    summary:
      "Leading frontend delivery on React and Next.js product work for remote teams — performance, accessibility, and reliable release cadence.",
    highlights: [
      "Own feature delivery across React, Next.js, and Tailwind UI systems",
      "Integrate REST and GraphQL with Redux Toolkit and RTK Query",
      "Raise quality bars with Selenium, Cucumber, and Gherkin automation",
      "Partner with design and backend to ship accessible, production-ready UI",
    ],
  },
  {
    role: "Technical Support Engineer",
    company: "Storyblok",
    date: "2022",
    range: "Jul 2022 – Jan 2024",
    summary:
      "1.5 years supporting enterprise headless CMS customers across web, API, and SaaS — translating complex platform issues into clear solutions.",
    highlights: [
      "Owned support lifecycles end-to-end while hitting SLAs",
      "Troubleshot mobile web, API, and enterprise SaaS issues",
      "Guided implementations with React, Next.js, and Astro",
      "Worked in Salesforce and Zendesk; contributed to test automation",
    ],
  },
  {
    role: "Community Organizer & Frontend Developer",
    company: "React Developer Community Kenya",
    date: "2021",
    range: "May 2021 – Present",
    summary:
      "Co-leading East Africa’s React community for 5 years — meetups, mentoring, learning programs, and RenderCon Kenya.",
    highlights: [
      "Helped grow an active regional React community from a small core",
      "Organize workshops, meetups, and learning rituals across Kenya",
      "Support RenderCon Kenya as a community builder",
      "Ship community-facing frontend for ReactDevsKe",
    ],
  },
  {
    role: "Frontend Engineer",
    company: "Marathon",
    date: "2022",
    range: "Apr 2022 – Jun 2022",
    summary:
      "Product and service experience work in Nairobi — frontend delivery for people-centered digital products.",
  },
  {
    role: "Frontend Developer",
    company: "Sokoplace",
    date: "2021",
    range: "Nov 2021 – Mar 2022",
    summary: "Frontend product development for Nairobi-based product experiences.",
  },
  {
    role: "Frontend Web Developer",
    company: "FicLin",
    date: "2021",
    range: "May 2021 – Sep 2021",
    summary:
      "Startup frontend delivery with a focus on migration and reusable UI systems.",
    highlights: [
      "Migrated the product from React to Next.js and TypeScript",
      "Mentored juniors on Chakra UI patterns and smaller reusable components",
    ],
  },
];

export const projects: Project[] = [
  {
    image: "/assets/images/gonasi-cover.jpg",
    name: "Gonasi",
    role: "Frontend product engineering",
    year: "2024",
    tags: ["React", "Next.js", "Supabase", "Product"],
    summary:
      "Course builder for guided learning outcomes. Shipped product UI for lesson flows, progress, and Supabase-backed student journeys.",
    links: [{name: "Visit", url: "https://www.gonasi.com/"}],
  },
  {
    image: "/assets/images/reactdevske-cover.jpg",
    name: "ReactDevsKe",
    role: "Community platform · ongoing",
    year: "2021 – Present",
    tags: ["React", "Next.js", "Community", "RenderCon"],
    summary:
      "Community platform for React Developer Community Kenya — meetups, learning, and the regional energy behind RenderCon.",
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
];

export const craft = {
  points: [
    "5 years shipping production React and Next.js interfaces",
    "Enterprise CMS depth from Storyblok support across web and API",
    "State, data, and delivery with Redux Toolkit, RTK Query, REST, and GraphQL",
    "Community leadership and mentoring across ReactDevsKe / RenderCon Kenya",
  ],
  stack: [
    "TypeScript",
    "React",
    "Next.js",
    "Node.js",
    "Tailwind",
    "GraphQL",
    "Storyblok",
    "Testing",
  ],
};
