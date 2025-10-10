// app/content.ts
export const profile = {
  name: "Jayant",
  email: "iamjayant246@gmail.com",
  location: "Chandigarh, IN",
};

export const tech = [
  "C++","C","Python","JavaScript","TypeScript","SQL",
  "React","Next.js","Node.js","Express","TailwindCSS",
  "Firebase","Prisma","PostgreSQL","MongoDB","AWS","Git","JWT","Zod",
];

export const projects = [
  {
    title: "AI Voice Interview Platform — PrepWise",
    blurb: "Real-time AI voice interviews with STT/TTS, sessions, and a clean UI.",
    impact: [
      "90% transcription accuracy (speech→text) for AI analysis",
      "30% lower agent response latency via TTS/NLP pipeline tuning",
      "95% success rate handling audio inputs (robust error paths)",
      "20% faster session queries after DB optimizations",
    ],
    tech: ["Next.js","Node.js","React","TailwindCSS","Firebase","Vapi"],
    links: { github: "https://github.com/KindaJayant/ai-interview" },
    images: ["/projects/prepwise-1.png","/projects/prepwise-2.png"],
  },
  {
    title: "SaaS AI Platform",
    blurb: "Multi-tool AI app with usage billing and polished UI kit.",
    impact: [
      "25% faster content generation with prompt/model tweaks",
      "95% accuracy on common code-gen tasks",
      "30% faster dev via modular UI (Tailwind + shadcn)",
    ],
    tech: ["Next.js","TypeScript","Stripe","TailwindCSS","MongoDB"],
    links: { github: "https://github.com/KindaJayant/SAAS-AI-Platform" },
    images: ["/projects/saas-1.png"],
  },
  {
    title: "MyBlog",
    blurb: "Personal blog with JWT auth and AI-assisted suggestions.",
    impact: [
      "15% faster backend responses after Mongo schema tuning",
      "20% better engagement via AI suggestion module",
    ],
    tech: ["React","MongoDB","Node.js","Express","JWT"],
    links: { github: "https://github.com/KindaJayant/my-blog" },
    images: [],
  },
];

export const experience = [
  {
    company: "NVISH Solutions",
    role: "Web Developer Intern",
    location: "Chandigarh, IN",
    period: "Jun–Jul 2024",
    bullets: [
      "−75% time to render user databases (MongoDB optimizations)",
      "−40% page load, −15% bounce via modular React + Redux across 5 client projects",
      "Shipped role-based features, fortified security, RESTful APIs; managed code with Git",
    ],
  },
  {
    company: "Self-Employed",
    role: "Freelance Developer",
    location: "",
    period: "2025–Present",
    bullets: [
      "Built/maintain personal portfolio (Three.js/React/Vite/WebAPI)",
      "Continuously expanding modern web + backend skills",
    ],
  },
];
