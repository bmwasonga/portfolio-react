/* Change this file to get your personal Portfolio */

// Summary And Greeting Section

import emoji from "react-easy-emoji";
export type FooterLink = { name: string; url: string };
export type Project = {
  image: string;
  projectName: string;
  projectDesc: string;
  footerLink?: FooterLink[];
};
export type Experience = {
  role: string;
  company: string;
  companylogo: string;
  date: string;
  desc: string;
  descBullets?: string[];
};
export type School = {
  schoolName: string;
  logo: string;
  subHeader: string;
  duration: string;
  desc: string;
  descBullets?: string[];
};
export type Blog = {
  url: string;
  title: string;
  description: string;
  image?: string;
};
export type Talk = {
  title: string;
  subtitle: string;
  slides_url?: string;
  event_url?: string;
};
export type AchievementCardData = {
  title: string;
  subtitle: string;
  image: string;
  footerLink: FooterLink[];
};


const greeting = {
  username: "Ben Wasonga",
  kicker: "Senior Frontend Engineer · Nairobi",
  title: "I design and ship interfaces that feel alive.",
  subTitle: emoji(
    "Full-stack minded frontend engineer building resilient React and Next.js products — with deep experience in headless CMS, developer communities, and teaching complex ideas clearly."
  ),
  resumeLink:
    "https://drive.google.com/file/d/17cLscsRbXPHNCms1XqNkOZi65qSampa0/view?usp=sharing",
  displayGreeting: true,
};

// Social Media Links

const socialMediaLinks = {
  github: "https://github.com/bmwasonga",
  linkedin: "https://www.linkedin.com/in/benwasonga/",
  gmail: "bmwasonga@gmail.com",
  stackoverflow: "https://stackoverflow.com/users/14143665/wasonga",
  twitter: "https://twitter.com/ItsWasonga",
  display: true,
};

// Skills Section

const skillsSection = {
  title: "What I build",
  subTitle:
    "Product frontend, community systems, and the glue that keeps apps shipping",
  skills: [
    emoji(
      "⚡ Fast, accessible web apps with React, Next.js, TypeScript, and Tailwind"
    ),
    emoji(
      "⚡ State and data layers with Redux Toolkit, RTK Query, REST, and GraphQL"
    ),
    emoji(
      "⚡ Headless CMS and SaaS support experience (Storyblok) across React, Next.js, and Astro"
    ),
    emoji(
      "⚡ Community leadership — mentoring, workshops, and growth for ReactDevsKe / RenderCon Kenya"
    ),
    emoji(
      "⚡ Quality mindset with automated testing (Selenium, Cucumber, Gherkin)"
    ),
  ],

  softwareSkills: [
    { skillName: "JavaScript", fontAwesomeClassname: "fab fa-js" },
    { skillName: "TypeScript", fontAwesomeClassname: "fas fa-code" },
    { skillName: "React", fontAwesomeClassname: "fab fa-react" },
    { skillName: "Next.js", fontAwesomeClassname: "fas fa-bolt" },
    { skillName: "Node.js", fontAwesomeClassname: "fab fa-node" },
    { skillName: "Tailwind", fontAwesomeClassname: "fas fa-wind" },
    { skillName: "GraphQL", fontAwesomeClassname: "fas fa-project-diagram" },
    { skillName: "MongoDB", fontAwesomeClassname: "fas fa-database" },
    { skillName: "HTML5", fontAwesomeClassname: "fab fa-html5" },
    { skillName: "CSS3", fontAwesomeClassname: "fab fa-css3-alt" },
    { skillName: "Sass", fontAwesomeClassname: "fab fa-sass" },
    { skillName: "Git", fontAwesomeClassname: "fab fa-git-alt" },
    { skillName: "Docker", fontAwesomeClassname: "fab fa-docker" },
    { skillName: "AWS", fontAwesomeClassname: "fab fa-aws" },
  ],
  display: true,
};

// Education Section

const educationInfo = {
  display: true,
  schools: [
    {
      schoolName: "Lukenya University",
      logo: "/assets/images/lukenya-mark.svg",
      subHeader: "Bachelor of Education (English & Literature / ESL)",
      duration: "2016 – 2021",
      desc: "Education background that still shapes how I document, mentor, and explain technical concepts.",
      descBullets: [
        "B.Ed focused on English & Literature / teaching ESL",
        "Bridges technical complexity with clear communication",
      ],
    },
    {
      schoolName: "Codecademy",
      logo: "/assets/images/codecademy-mark.svg",
      subHeader: "Front-End Engineer Career Path",
      duration: "2020 – 2021",
      desc: "Intensive frontend and JavaScript training that kicked off the engineering path.",
      descBullets: [
        "Front-End Engineer Career Path",
        "Create a Front-End App with React",
        "Create a Back-End App with JavaScript",
        "Web Development Career Path",
      ],
    },
  ],
};

// Proficiency bars

const techStack = {
  viewSkillBars: true,
  experience: [
    {
      Stack: "Frontend (React / Next.js)",
      progressPercentage: "92%",
    },
    {
      Stack: "TypeScript / JavaScript",
      progressPercentage: "88%",
    },
    {
      Stack: "UI systems & Tailwind",
      progressPercentage: "85%",
    },
    {
      Stack: "APIs / Node / CMS",
      progressPercentage: "75%",
    },
  ],
  displayCodersrank: false,
};

// Work experience section

const workExperiences = {
  display: true,
  experience: [
    {
      role: "Senior Frontend Engineer",
      company: "SilverBirch Studios",
      companylogo: "/assets/images/silverbirch.svg",
      date: "Jan 2025 – Present",
      desc: "Remote frontend engineering for product teams shipping React and Next.js applications.",
      descBullets: [
        "Build and maintain fast, responsive apps with React and Next.js",
        "Integrate REST and GraphQL APIs for seamless data flow",
        "Manage state and performance with Redux Toolkit and RTK Query",
        "Ship reusable UI with Tailwind CSS; automate tests with Selenium, Cucumber, and Gherkin",
        "Partner with design and backend to ship accessible, reliable features",
      ],
    },
    {
      role: "Community Organizer & Frontend Developer",
      company: "React Developer Community Kenya",
      companylogo: "/assets/images/reactdevske.svg",
      date: "May 2021 – Present",
      desc: "Co-leader helping grow East Africa’s React community through meetups, mentoring, and RenderCon Kenya.",
      descBullets: [
        "Helped grow membership from a tiny core to 100+ active members early on",
        "Organize meetups, workshops, and recruiter connections (including Moringa)",
        "Create learning materials and keep weekly community rituals strong",
        "Support RenderCon Kenya as a community builder for the regional React ecosystem",
      ],
    },
    {
      role: "Technical Support Engineer",
      company: "Storyblok",
      companylogo: "/assets/images/storyblok-mark.svg",
      date: "Jul 2022 – Jan 2024",
      desc: "Enterprise headless CMS support across web, API, and SaaS — translating complex platform issues into clear solutions.",
      descBullets: [
        "Owned the support lifecycle end-to-end while hitting SLAs",
        "Troubleshot mobile web, API, and enterprise SaaS issues",
        "Worked in Salesforce and Zendesk; contributed to test automation",
        "Helped clients implement solutions with React, Next.js, and Astro",
      ],
    },
    {
      role: "Software Engineer",
      company: "Marathon",
      companylogo: "/assets/images/marathon.svg",
      date: "Apr 2022 – Jun 2022",
      desc: "Experience-design company in Nairobi focused on product and service experiences that connect with people.",
    },
    {
      role: "Frontend Developer",
      company: "Sokoplace",
      companylogo: "/assets/images/sokoplace.svg",
      date: "Nov 2021 – Mar 2022",
      desc: "Frontend development for product experiences in Nairobi.",
    },
    {
      role: "Frontend Web Developer",
      company: "FicLin",
      companylogo: "/assets/images/ficlin.svg",
      date: "May 2021 – Sep 2021",
      desc: "Startup frontend work with a focus on migration, design systems, and mentoring.",
      descBullets: [
        "Migrated the project from React to Next.js and TypeScript for SEO, speed, and safer delivery",
        "Led junior-dev discussions on Chakra UI best practices and smaller reusable components",
      ],
    },
  ],
};

const openSource = {
  showGithubProfile: "true",
  display: true,
};

// Featured projects

const bigProjects = {
  title: "Selected work",
  subtitle:
    "Product engineering, community platforms, and builds that show how I think",
  projects: [
    {
      image: "/assets/images/gonasi-cover.svg",
      projectName: "Gonasi",
      projectDesc:
        "Interactive course builder for real learning outcomes (think Brilliant-style guided learning). Frontend product work with modern JS and Supabase-backed flows.",
      footerLink: [
        {
          name: "Visit Gonasi",
          url: "https://www.gonasi.com/",
        },
      ],
    },
    {
      image: "/assets/images/reactdevske-og.png",
      projectName: "ReactDevsKe Website",
      projectDesc:
        "Community showcase site for React Developer Community Kenya — the home base for meetups, learning, and RenderCon Kenya energy.",
      footerLink: [
        {
          name: "View on GitHub",
          url: "https://github.com/bmwasonga/reactdevske-website",
        },
        {
          name: "ReactDevsKe",
          url: "https://kommunity.com/reactjs-developer-community-kenya-reactdevske",
        },
      ],
    },
    {
      image: "/assets/images/movie-app.png",
      projectName: "Movie World",
      projectDesc:
        "Movie discovery app powered by the MovieDB API — early product exploration with React.",
      footerLink: [
        {
          name: "Visit Website",
          url: "https://mystifying-movieapp-20.netlify.app/",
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
          name: "View the code",
          url: "https://github.com/bmwasonga/socks-world",
        },
      ],
    },
    {
      image: "/assets/images/disney.png",
      projectName: "Disney+ clone",
      projectDesc: "Working Disney+ inspired clone exploring media UI patterns.",
      footerLink: [
        {
          name: "View the code",
          url: "https://github.com/bmwasonga/disney-plus/",
        },
      ],
    },
    {
      image: "/assets/images/netflix.png",
      projectName: "Netflix clone",
      projectDesc: "Netflix-inspired streaming UI clone built for practice and polish.",
      footerLink: [
        {
          name: "View the code",
          url: "https://github.com/bmwasonga/netflix-clone/",
        },
      ],
    },
    {
      image: "/assets/images/to-do.png",
      projectName: "To-do list",
      projectDesc: "Simple to-do app focused on clean UX and everyday utility.",
      footerLink: [
        {
          name: "Visit the website",
          url: "https://wasongatodo.netlify.app/",
        },
      ],
    },
  ],
  display: true,
};

// Achievements

const achievementSection = {
  title: emoji("Highlights 🏆"),
  subtitle:
    "Community impact, learning milestones, and credentials that shaped the craft",

  achievementsCards: [
    {
      title: "ReactDevsKe Co-leader",
      subtitle:
        "Helped grow React Developer Community Kenya and support RenderCon Kenya — East Africa’s community-first React conference.",
      image: "/assets/images/reactdevske.svg",
      footerLink: [
        {
          name: "Open Collective",
          url: "https://opencollective.com/reactdevske",
        },
        {
          name: "RenderCon",
          url: "https://rendercon.org/",
        },
      ],
    },
    {
      title: "Codecademy Front-End Engineer",
      subtitle:
        "Completed the Front-End Engineer Career Path plus React and JavaScript backend skill paths.",
      image: "/assets/images/codecademy-mark.svg",
      footerLink: [
        {
          name: "Front-End Path",
          url: "https://codecademy.com/profiles/benWasonga/certificates/5f85dd867b67b60014ac9ea3",
        },
        {
          name: "React Skill Path",
          url: "https://codecademy.com/profiles/benWasonga/certificates/5c9ce0b45f1de879ebcad4fd",
        },
        {
          name: "Back-End JS Path",
          url: "https://codecademy.com/profiles/benWasonga/certificates/5cb678013709022f5b908913",
        },
      ],
    },
    {
      title: "Storyblok platform expertise",
      subtitle:
        "1.5 years supporting enterprise headless CMS customers across web, API, and SaaS — including React, Next.js, and Astro implementations.",
      image: "/assets/images/storyblok-mark.svg",
      footerLink: [
        {
          name: "Storyblok",
          url: "https://www.storyblok.com/",
        },
      ],
    },
  ],
  display: true,
};

// Blogs Section

const blogSection = {
  title: "Writing & notes",
  subtitle: "Places I share learning, community updates, and build notes",

  blogs: [
    {
      url: "https://wasonga.hashnode.dev/",
      title: "Hashnode blog",
      description:
        "Long-form notes and posts on Hashnode as new ideas land.",
      image: "/assets/images/hashnode-cover.svg",
    },
    {
      url: "https://benwasonga.netlify.app/",
      title: "benwasonga.netlify.app",
      description: "Personal site / writing home linked from GitHub.",
      image: "/assets/images/netlify-cover.svg",
    },
    {
      url: "https://www.linkedin.com/in/benwasonga/",
      title: "LinkedIn posts",
      description:
        "Community updates, RenderCon moments, and product-building reflections.",
      image: "/assets/images/linkedin-cover.svg",
    },
  ],
  display: true,
};

// Talks Sections

const talkSection = {
  title: "Talks & sessions",
  subtitle: emoji(
    "I host and contribute to community sessions across ReactDevsKe 💬"
  ),

  talks: [
    {
      title: "ReactDevsKe meetups & workshops",
      subtitle:
        "Ongoing community sessions, mentoring, and meetup programming in Nairobi and beyond (including coastal editions).",
      slides_url: "",
      event_url:
        "https://kommunity.com/reactjs-developer-community-kenya-reactdevske",
    },
    {
      title: "React × Vue Kenya joint space",
      subtitle:
        "Helped bring React Developer Community Kenya and Vue.js Kenya together for a shared learning session (Sep 2022).",
      slides_url: "",
      event_url:
        "https://www.linkedin.com/posts/benwasonga_react-space-learnandgrow-activity-6976153698599088128-fZuJ",
    },
  ],
  display: true,
};


const contactInfo = {
  title: emoji("Contact Me ☎️"),
  subtitle:
    "Building something in React/Next, need community energy, or just want to say hi? Inbox is open. Languages: English & Swahili.",
  number: "+254701598106",
  email_address: "bmwasonga@gmail.com",
};

// Twitter Section

const twitterDetails = {
  userName: "ItsWasonga",
  display: true,
};

export {
  greeting,
  socialMediaLinks,
  skillsSection,
  educationInfo,
  techStack,
  workExperiences,
  openSource,
  bigProjects,
  achievementSection,
  blogSection,
  talkSection,
  contactInfo,
  twitterDetails,
};
