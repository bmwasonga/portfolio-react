export type FooterLink = {name: string; url: string};

export type Project = {
  image: string;
  projectName: string;
  projectDesc: string;
  footerLink?: FooterLink[];
};

export type Experience = {
  role: string;
  company: string;
  date: string;
  desc: string;
  descBullets?: string[];
};

const greeting = {
  username: "Ben Wasonga",
  kicker: "Senior Frontend Engineer · Nairobi",
  title: "Interfaces that feel alive.",
  subTitle:
    "I ship resilient React and Next.js products — headless CMS, community platforms, and teaching complex ideas clearly.",
  resumeLink:
    "https://drive.google.com/file/d/17cLscsRbXPHNCms1XqNkOZi65qSampa0/view?usp=sharing",
  heroImage: "/assets/images/reactdevske-og.png",
  displayGreeting: true,
};

const socialMediaLinks = {
  github: "https://github.com/bmwasonga",
  linkedin: "https://www.linkedin.com/in/benwasonga/",
  gmail: "bmwasonga@gmail.com",
  twitter: "https://twitter.com/ItsWasonga",
  display: true,
};

const skillsSection = {
  title: "Craft",
  subTitle: "What I reach for when shipping product.",
  skills: [
    "Fast, accessible apps with React, Next.js, TypeScript, and Tailwind",
    "State and data with Redux Toolkit, RTK Query, REST, and GraphQL",
    "Headless CMS and SaaS (Storyblok) across React, Next.js, and Astro",
    "Community leadership for ReactDevsKe and RenderCon Kenya",
  ],
  softwareSkills: [
    "TypeScript",
    "React",
    "Next.js",
    "Node.js",
    "Tailwind",
    "GraphQL",
    "Storyblok",
    "Docker",
  ],
  display: true,
};

const workExperiences = {
  display: true,
  experience: [
    {
      role: "Senior Frontend Engineer",
      company: "SilverBirch Studios",
      date: "Jan 2025 – Present",
      desc: "Remote product frontend for React and Next.js applications.",
      descBullets: [
        "Ship fast, accessible UI with React, Next.js, and Tailwind",
        "Integrate REST and GraphQL; manage state with Redux Toolkit and RTK Query",
        "Automate quality with Selenium, Cucumber, and Gherkin",
      ],
    },
    {
      role: "Community Organizer & Frontend Developer",
      company: "React Developer Community Kenya",
      date: "May 2021 – Present",
      desc: "Co-lead for East Africa’s React community — meetups, mentoring, RenderCon Kenya.",
      descBullets: [
        "Grew membership and weekly community rituals",
        "Organize workshops and learning spaces across Kenya",
        "Support RenderCon Kenya as a regional community builder",
      ],
    },
    {
      role: "Technical Support Engineer",
      company: "Storyblok",
      date: "Jul 2022 – Jan 2024",
      desc: "Enterprise headless CMS support across web, API, and SaaS.",
      descBullets: [
        "Owned support end-to-end against SLAs",
        "Helped clients ship with React, Next.js, and Astro",
      ],
    },
    {
      role: "Earlier frontend roles",
      company: "Marathon · Sokoplace · FicLin",
      date: "2021 – 2022",
      desc: "Product frontend in Nairobi — including a React → Next.js + TypeScript migration and design-system mentoring at FicLin.",
    },
  ],
};

const bigProjects = {
  title: "Selected work",
  subtitle: "Product engineering and community platforms.",
  projects: [
    {
      image: "/assets/images/gonasi-cover.svg",
      projectName: "Gonasi",
      projectDesc:
        "Interactive course builder for guided learning outcomes. Frontend product work with modern JS and Supabase-backed flows.",
      footerLink: [{name: "Visit Gonasi", url: "https://www.gonasi.com/"}],
    },
    {
      image: "/assets/images/reactdevske-og.png",
      projectName: "ReactDevsKe",
      projectDesc:
        "Community home for React Developer Community Kenya — meetups, learning, and RenderCon energy.",
      footerLink: [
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
      image: "/assets/images/socks.png",
      projectName: "Socks World",
      projectDesc:
        "E-commerce experiment with React, MongoDB, and Stripe payments.",
      footerLink: [
        {
          name: "View code",
          url: "https://github.com/bmwasonga/socks-world",
        },
      ],
    },
  ],
  display: true,
};

const writingSection = {
  title: "Writing",
  subtitle: "Notes on building, community, and craft.",
  links: [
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
  ],
  display: true,
};

const contactInfo = {
  title: "Let’s build",
  subtitle:
    "React or Next.js product work, community collaboration, or a hello — inbox is open. English & Swahili.",
  number: "+254701598106",
  email_address: "bmwasonga@gmail.com",
};

export {
  greeting,
  socialMediaLinks,
  skillsSection,
  workExperiences,
  bigProjects,
  writingSection,
  contactInfo,
};
