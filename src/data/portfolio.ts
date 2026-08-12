export const profile = {
  name: "Sourabh Yadav",
  title: "Full Stack Web Developer",
  location: "Gurugram, India",
  email: "sourabhyadav564@gmail.com",
  phone: "+91 6375197371",
  github: "https://github.com/sourabhyadav564",
  linkedin: "https://www.linkedin.com/in/sourabhyadav100/",
  githubLabel: "github.com/sourabhyadav564",
  linkedinLabel: "linkedin.com/in/sourabhyadav100",
  pitch:
    "I design and ship production web applications end-to-end — React/Next.js frontends, Node.js and Spring Boot backends, and the data layers that hold them together.",
  summary:
    "Full Stack Web Developer with 4+ years of experience designing and shipping production web applications end-to-end — React.js/Next.js frontends, Node.js and Spring Boot backends, PostgreSQL/SQL data layers. Owns the full delivery pipeline: API design, database modeling, authentication, caching, cloud deployment. Hands-on experience integrating AI/LLM-powered features into web products (OpenAI API, prompt engineering).",
};

/** Rotating roles under the hero headline. */
export const roles = [
  "Full Stack Web Developer",
  "React & Next.js Engineer",
  "Node.js / Spring Boot Backends",
  "AI & LLM Product Features",
];

export const stats = [
  { value: 4, suffix: "+", label: "Years shipping production apps" },
  { value: 30, suffix: "+", label: "Hardware test modules powered" },
  { value: 250, suffix: "+", label: "Device specs exposed via APIs" },
  { value: 20, suffix: "%", label: "Faster API response time" },
];

/** "What I do" — capability areas, each with the concrete work behind it. */
export const services = [
  {
    title: "Product frontends",
    body: "React and Next.js interfaces built for real usage — accessible, responsive, and fast on mid-range hardware, with state and data-fetching that stay predictable as the app grows.",
    points: ["React / Next.js", "TypeScript", "Tailwind CSS", "Design systems"],
  },
  {
    title: "Backends & APIs",
    body: "REST and WebSocket services in Node.js and Spring Boot: schema design, auth, caching layers, and background pipelines that keep data in sync across clients.",
    points: ["REST & WebSockets", "PostgreSQL / MongoDB", "Caching", "Microservices"],
  },
  {
    title: "AI-powered features",
    body: "LLM capabilities wired into real product workflows — summarization, review and estimation — with prompt design, evaluation and cost/latency budgets treated as engineering work.",
    points: ["OpenAI API", "Prompt engineering", "RAG pipelines", "Vector DBs"],
  },
  {
    title: "Ship & operate",
    body: "Release management end-to-end: containerized builds, CI/CD pipelines, staged rollouts to AWS, and the monitoring needed to catch regressions before users do.",
    points: ["Docker", "GitHub Actions", "AWS EC2 / S3", "Staged rollouts"],
  },
];

export const experience = [
  {
    role: "Software Development Engineer - I (Full Stack, AI Features)",
    company: "Zime.ai",
    period: "Dec 2025 – May 2026",
    summary:
      "Owned CRM and internal dashboard features end-to-end, from Spring Boot services through to the AI capabilities layered on top of them.",
    stack: ["Spring Boot", "Java", "OpenAI API", "WebSockets", "PostgreSQL"],
    bullets: [
      "Built backend APIs and data pipelines using Spring Boot to power CRM and internal dashboard features, owning the system end-to-end.",
      "Integrated LLM-powered capabilities (OpenAI API, prompt engineering) into dashboard workflows for AI-assisted data summarization.",
      "Designed REST APIs and WebSockets for real-time data sync.",
      "Built an offline-first data capture and sync pipeline.",
      "Improved API/app performance through caching and query optimization.",
    ],
  },
  {
    role: "Software Developer (Full Stack)",
    company: "Mobilicis India Pvt. Ltd.",
    period: "Apr 2022 – Aug 2025",
    summary:
      "Core engineer on ORUphones, a device diagnostics and recommerce platform, covering backend services, the relational data layer and releases.",
    stack: ["Node.js", "React.js", "MongoDB", "REST APIs", "CI/CD"],
    bullets: [
      "Built ORUphones (oruphones.com), a diagnostics and recommerce web platform — backend services and RESTful APIs powering 30+ hardware test modules and a structured relational data layer.",
      "Built and shipped Phone Health Check and Device Info services, exposing 250+ device specifications via backend APIs.",
      "Improved system performance and response time by 20%.",
      "Owned release management end-to-end (CI/CD, staged rollouts).",
    ],
  },
];

export const projects = [
  {
    name: "Sprint Sense",
    link: "https://sprintsense.netlify.app",
    linkLabel: "sprintsense.netlify.app",
    year: "2026",
    role: "Solo — design, frontend, backend",
    blurb:
      "AI-powered sprint planning and code review tool for small dev teams. Built solo with React/Next.js, Node.js and LLM APIs.",
    highlights: [
      "AI auto-fill sprint planning — backlog-aware and capacity-fitted",
      "Two-pass AI PR review that cross-checks diffs against tickets",
      "Codebase-aware AI story-point estimation with confidence scoring",
      "Real-time Kanban board",
      "Bidirectional sync with GitHub, GitLab, Jira, Bitbucket, Linear and Slack",
    ],
    tags: ["Next.js", "Node.js", "LLM APIs", "Real-time"],
  },
  {
    name: "ORUphones",
    link: "https://www.oruphones.com",
    linkLabel: "oruphones.com",
    year: "2022 – 2025",
    role: "Backend & platform engineer",
    blurb:
      "Device diagnostics and recommerce platform where sellers grade a phone through an automated health check before listing it.",
    highlights: [
      "RESTful services behind 30+ hardware test modules",
      "Phone Health Check and Device Info APIs exposing 250+ specifications",
      "Structured relational data layer for devices, listings and test results",
      "20% faster response times via caching and query optimization",
      "End-to-end release management with CI/CD and staged rollouts",
    ],
    tags: ["Node.js", "REST APIs", "MongoDB", "CI/CD"],
  },
  {
    name: "PIB News Platform",
    link: null,
    linkLabel: "Smart India Hackathon 2022 — Winner",
    year: "2022",
    role: "Full stack — team of six",
    blurb:
      "Multilingual news web app built for the Press Information Bureau, with ministry-wise categorization and intelligent content filtering.",
    highlights: [
      "Ministry-wise categorization of government press releases",
      "Multilingual delivery for regional reach",
      "Content filtering to surface relevant releases per reader",
      "Judged winner among national finalists",
    ],
    tags: ["React.js", "Node.js", "MongoDB", "NLP"],
  },
];

export const skills = [
  {
    category: "Frontend",
    items: ["React.js", "Next.js", "JavaScript", "TypeScript", "HTML5", "CSS3", "Tailwind CSS"],
  },
  {
    category: "Backend",
    items: ["Node.js", "Spring Boot", "Java", "REST APIs", "WebSockets", "Microservices"],
  },
  { category: "Databases", items: ["PostgreSQL", "MySQL", "MongoDB", "SQL"] },
  {
    category: "AI / LLM",
    items: ["OpenAI API", "Prompt Engineering", "LangChain", "RAG Pipelines", "Vector DBs"],
  },
  {
    category: "Cloud & DevOps",
    items: ["AWS EC2", "AWS S3", "Docker", "Git", "GitHub Actions", "Jenkins", "CI/CD"],
  },
  {
    category: "Architecture",
    items: ["Clean Architecture", "MVVM", "Repository Pattern", "Dependency Injection"],
  },
];

export const education = {
  degree: "B.Tech (Computer Science & Engineering)",
  school: "Modern Institute of Technology and Research Centre",
  period: "2019 – 2023",
};

export const achievement = {
  title: "Smart India Hackathon 2022 — Winner",
  body: "Built a web news app for the Press Information Bureau (PIB): multilingual, ministry-wise categorization and intelligent content filtering.",
};

export const navLinks = [
  { href: "#about", label: "About" },
  { href: "#services", label: "What I do" },
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Contact" },
];
