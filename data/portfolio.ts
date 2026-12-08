// EDIT THIS FILE ONLY. Everything on the website comes from here.
// To add a new project, skill or qualification, copy one block inside its list and change the text.
// Leave "demo" or "code" as "" and the card shows "link coming soon".

import Education from "@/app/education/page";

export type Project = {
  name: string;
  type: string;
  category: string;
  description: string;
  stack: string[];
  demo?: string;
  code?: string;
};

export const portfolio = {
  name: "RISVIKA MOHANARAJ",
  shortName: "RM",
  Education: "HND in CS Graduate",
  role: "· Full-Stack Developer · AI Product Builder",
  location: "Sri Lanka",
  timezone: "Asia/Colombo", // powers the live clock in the header
  email: "risvikamohanraj@gmail.com",
  availability: "The Future is AI",
  intro:
    "I build full-stack web applications and turn ideas into working products, using AI as a powerful tool in my workflow.",
  typed: [
    "Understanding How Technology Works",
    "Building Full-Stack web Applications",
    "Turning ideas into products with AI",
    "Learning something new every day",
  ],
  tagline:
    "HND in Computer Science graduate and full-stack developer, building practical software one project at a time.",

  // Contact: replace every value. WhatsApp = country code + number, digits only (Sri Lanka starts with 94).
  contact: {
    whatsapp: "94769922163",
    linkedin: "https://www.linkedin.com/in/risvika-mohanaraj/",
    github: "https://github.com/yourusername",
    instagram: "https://www.instagram.com/its_rish_06",
    live: "https://your-portfolio.vercel.app",
  },
  handles: {
    linkedin: "in/risvika-mohanaraj",
    github: "Rishas2006",
    instagram: "@its_rish_06",
  },

  orbit: ["HTML", "CSS", "JavaScript", "React", "Next.js", "Java", "MySQL"],

  about: [
    "I’m an HND in Computer Science graduate in Sri Lanka who enjoys building complete systems, from the database to the screen the user sees.",
    "My goal is to become an AI Engineer. Until then, I learn by building real projects, earning new qualifications and sharing the results here.",
  ],
  aboutCards: [
    {
      icon: "grad",
      title: "HND in Computer Science Graduate",
      text: "Graduated with an HND in Computer Science, with a focus on programming, databases and web development.",
    },
    {
      icon: "bot",
      title: "AI Product Builder",
      text: "Turning ideas into working products by writing precise requirements for AI, then reviewing, testing and refining the result.",
    },
    {
      icon: "code",
      title: "Full-Stack Developer",
      text: "Building web applications from the database to the interface with React, Next.js, MySQL and PostgreSQL.",
    },
    {
      icon: "refresh",
      title: "Continuous Learner",
      text: "Adding new skills every year, from computer science to MS Office and English diplomas.",
    },
  ],
  focus: [
    "Full-stack web development",
    "Java and OOP",
    "MySQL and PostgreSQL",
    "AI-assisted product building",
    "Next.js and Vercel",
  ],
  philosophy: ["Think.", "Build.", "Ship.", "Improve."],

  skills: [
    {
      group: "Programming",
      items: [
        {
          icon: "cpu",
          name: "C",
          desc: "Core programming and problem-solving fundamentals.",
        },
        {
          icon: "java",
          name: "Java",
          desc: "Object-oriented programming, used in my hospital and ATM banking projects.",
        },
        {
          icon: "code",
          name: "JavaScript",
          desc: "Interactive behaviour for the web and the language behind React and Next.js.",
        },
      ],
    },
    {
      group: "Web Development",
      items: [
        {
          icon: "layout",
          name: "HTML",
          desc: "Semantic, accessible page structure.",
        },
        {
          icon: "pen",
          name: "CSS",
          desc: "Responsive layouts, animation and modern styling.",
        },
        {
          icon: "react",
          name: "React",
          desc: "Reusable, component-based user interfaces.",
        },
        {
          icon: "next",
          name: "Next.js",
          desc: "Full-stack React apps with routing, deployed on Vercel.",
        },
      ],
    },
    {
      group: "Databases",
      items: [
        {
          icon: "database",
          name: "MySQL",
          desc: "Relational design and queries, used in my hotel management system.",
        },
        {
          icon: "database",
          name: "PostgreSQL",
          desc: "Reliable relational data for full-stack applications.",
        },
      ],
    },
    {
      group: "Developer Tools",
      items: [
        {
          icon: "git",
          name: "Git",
          desc: "Version control and a clean project history.",
        },
        {
          icon: "github",
          name: "GitHub",
          desc: "Hosting code and collaborating on projects.",
        },
        {
          icon: "terminal",
          name: "Visual Studio Code",
          desc: "My everyday editor for writing and debugging code.",
        },
        {
          icon: "cloud",
          name: "Vercel",
          desc: "Fast deployment and live hosting for web apps.",
        },
      ],
    },
    {
      group: "Design & Productivity",
      items: [
        {
          icon: "figma",
          name: "Figma",
          desc: "Interface mockups and design planning.",
        },
        {
          icon: "workflow",
          name: "draw.io",
          desc: "System diagrams, flowcharts and database designs.",
        },
        {
          icon: "file",
          name: "Microsoft Office",
          desc: "Professional documents, spreadsheets and presentations.",
        },
      ],
    },
  ],
  ai: {
    title: "AI-Assisted Product Building",
    text: "I can turn an idea into a complete, working product by pairing clear requirements with AI tools. I define the problem, write precise prompts, review and test what the AI produces, and refine it until it is reliable, secure and ready to ship.",
    steps: ["Define", "Prompt", "Review", "Test", "Ship"],
  },
  learning: [
    {
      title: "Learn by doing",
      text: "I turn every new concept into a small exercise or feature before moving on.",
    },
    {
      title: "Build real projects",
      text: "Hospital, banking and hotel systems teach me how real software is structured.",
    },
    {
      title: "Ship and improve",
      text: "I deploy early on Vercel, gather feedback and keep refining.",
    },
  ],

  projects: [
    {
      name: "RH Hospital Management System",
      type: "Full-Stack Web Application",
      category: "Web",
      description:
        "A full-stack system that manages hospital operations in one place. Add what it does: patients, appointments, staff, billing.",
      stack: ["Full-Stack", "Web App"],
      demo: "rh-hms.vercel.app",
      code: "https://github.com/Rishas2006/UB004CS_Assignment008.git",
    },
    {
      name: "Hospital Management System",
      type: "Java Application",
      category: "Java",
      description:
        "A Java-based hospital management project. Add what it does and what you learned.",
      stack: ["Java"],
      demo: "",
      code: "https://github.com/Rishas2006/UB004CS_Assignment007.git",
    },
    {
      name: "ATM Banking System",
      type: "Java Application",
      category: "Java",
      description:
        "A Java ATM banking simulation. Add features such as balance checks, deposits and withdrawals.",
      stack: ["Java"],
      demo: "",
      code: "",
    },
    {
      name: "Hotel Management System",
      type: "Database Project",
      category: "Database",
      description:
        "A hotel management system built around a MySQL database. Add the features you built.",
      stack: ["MySQL"],
      demo: "",
      code: "https://github.com/Rishas2006/UB004CS_Assignment005.git",
    },
  ] as Project[],

  future: {
    title: "Future goal",
    text: "BSc in Computer Science with Artificial Intelligence, and a career as an AI Engineer.",
  },
  education: [
    {
      period: "2026",
      qualification: "Higher National Diploma (HND) in Computer Science",
      institution: "UPBRIGHT",
    },
    {
      period: "2026",
      qualification: "Diploma in MS Office",
      institution: "BBIIT",
    },
    {
      period: "2026",
      qualification: "Diploma in English",
      institution: "Royal Academy",
    },
    {
      period: "2025",
      qualification: "Advanced Level",
      institution: "Hindu Ladies College, Colombo",
    },
    {
      period: "2022",
      qualification: "Ordinary Level",
      institution: "AL- AQSHA College, Eheliyagoda",
    },
  ],
};
