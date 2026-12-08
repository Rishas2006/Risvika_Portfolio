// EDIT THIS FILE to change your services. Copy one block to add a new service.
// "icon" can be: web, mobile, design, code, bot (see components/ui.tsx).

export type Service = {
  icon: string;
  title: string;
  desc: string;
  points: string[];
  tech: string[];
};

export const services: Service[] = [
  {
    icon: "web",
    title: "Full-Stack Web Development",
    desc: "I build complete web applications, from the database and server logic to a fast, responsive interface. Every project is planned around your goals, tested on real devices and deployed live on Vercel.",
    points: [
      "Business websites and web applications",
      "Database design with MySQL or PostgreSQL",
      "Login, admin dashboards and management systems",
      "Responsive, accessible interfaces",
      "Deployment and hosting on Vercel",
    ],
    tech: ["Next.js", "React", "MySQL", "PostgreSQL", "Vercel"],
  },
  {
    icon: "mobile",
    title: "Mobile App Development",
    desc: "I turn your idea into a mobile app that feels smooth on both Android and iOS, starting with clear screens and user flows and ending with a working, tested product.",
    points: [
      "Cross-platform apps for Android and iOS",
      "Mobile-first screens and navigation",
      "API and database integration",
      "Testing on real devices",
      "Guidance on publishing to the app stores",
    ],
    tech: ["Cross-platform", "Mobile-first", "APIs"],
  },
  {
    icon: "design",
    title: "UI/UX Design",
    desc: "I design clean, user-centred interfaces that are easy to understand and a pleasure to use, from first sketches to polished, developer-ready screens that match your brand.",
    points: [
      "User flows and wireframes",
      "High-fidelity mockups in Figma",
      "Responsive layouts and design systems",
      "Clickable prototypes",
      "Usability review and refinements",
    ],
    tech: ["Figma", "draw.io", "Wireframing"],
  },
];

export const process = [
  {
    title: "Discuss",
    text: "We talk through your goals, your users and your timeline.",
  },
  {
    title: "Design",
    text: "I plan the structure and design the key screens for your approval.",
  },
  {
    title: "Build",
    text: "I develop it step by step and share progress along the way.",
  },
  {
    title: "Launch",
    text: "We test, deploy and I stay available for support after launch.",
  },
];
