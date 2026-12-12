const asset = (path: string) => `${import.meta.env.BASE_URL}${path}`;

export const profile = {
  firstName: "Anish",
  lastName: "Devnani",
  monogram: "AD",
  title: "Software Engineer",
  company: "Cisco",
  location: "Bangalore, India",
  email: "anishworkmails@gmail.com",
  linkedin: "https://www.linkedin.com/in/anish-devnani",
  github: "https://github.com/anishdv",
  resumeHref: asset("Anish_Devnani_Resume.pdf"),
  images: {
    cutout: asset("img/portrait-cutout.webp"),
    cutoutSmall: asset("img/portrait-cutout-sm.webp"),
    illustration: asset("img/portrait-illustration.webp"),
    photo: asset("img/anish.webp"),
    avatar: asset("img/anish-avatar.jpg"),
  },
  copyrightYear: 2026,
  kicker: "Software Engineer at Cisco",
  headline: "Backend systems, durable workflows, and AI-assisted tools.",
  summary:
    "I build backend platforms and distributed applications that make engineering work faster to see, safer to ship, and easier to recover. Two years at Cisco across test infrastructure, CI quality, and RAG-backed developer tools.",
} as const;

export const navLinks = [
  { href: "#work", label: "Résumé" },
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Contact" },
] as const;

export const metrics = [
  {
    value: "50%",
    label: "Faster catalog updates",
    detail: "Automated metadata onboarding and validation for Violet.",
  },
  {
    value: "40%",
    label: "Less review effort",
    detail: "Backend checks and frontend unit-test gates in CI.",
  },
  {
    value: "250–500",
    label: "Task transitions / sec",
    detail: "Chronicle p95 dispatch under 150 ms, crash-safe recovery.",
  },
] as const;

export const experience = [
  {
    company: "Cisco Systems",
    role: "Software Engineer",
    location: "Bangalore, India",
    summary: "Backend and platform work on Violet, Cisco's microservices test catalog and analytics platform for 75+ network feature domains.",
    start: "Sep 2024",
    end: "Present",
    bullets: [
      "Enhanced Violet, a microservices test catalog and analytics platform covering 75+ network feature domains, improving visibility into coverage, execution scenarios, quality signals, and release readiness.",
      "Cut catalog update latency by 50% by building automated metadata onboarding, synchronization, and validation pipelines.",
      "Designed an MCP-based metadata retrieval layer for low-latency discovery of test metadata, execution coverage, and release insights.",
      "Reduced manual code-review effort by 40% with backend validation checks and frontend unit-test gates.",
    ],
  },
  {
    company: "Cisco Systems",
    role: "Software Engineer Intern",
    location: "Bangalore, India",
    summary: "Built a RAG-based LLM assistant over Confluence, Jira and Jenkins so engineers could query docs, tickets and pipelines from one place.",
    start: "Jan 2024",
    end: "Jun 2024",
    bullets: [
      "Built a RAG-based LLM chatbot with Confluence, Jira, and Jenkins integrations so engineers could query docs, tickets, pipelines, and QA knowledge from one interface.",
      "Implemented ingestion, embedding, vector search, and response orchestration with LangChain, ChromaDB, GPT-3.5, and Flask.",
      "Reduced context switching for 50+ engineers, improving workflow efficiency by 40% and cutting manual effort by 35%.",
    ],
  },
] as const;

export const projects = [
  {
    year: "2026",
    name: "Chronicle",
    kicker: "Durable workflow orchestration",
    summary:
      "A PostgreSQL-backed durable workflow engine with persisted state machines and atomic state, history, and task transitions for crash recovery.",
    highlights: [
      "SKIP LOCKED claiming, leases, fencing tokens, retries, idempotency, compensation, timers, and signals.",
      "Sustained 250–500 task transitions per second with p95 dispatch latency below 150 ms.",
      "Recovered abandoned tasks within 2 seconds of lease expiry across 100 injected worker crashes with zero lost transitions.",
    ],
    stack: ["Go", "PostgreSQL", "Podman", "REST APIs"],
    diagram: "chronicle",
    result: { value: "500/s", label: "Task transitions · p95 < 150 ms" },
  },
  {
    year: "2024",
    name: "Moviease",
    kicker: "Full-stack booking platform",
    summary:
      "A movie ticket booking system with authentication, role-based access, and REST APIs for movies, shows, users, and reservations.",
    highlights: [
      "MongoDB-backed seat availability and reservation flows for concurrent user and administrator requests.",
      "End-to-end booking workflows with a React and Tailwind interface over a Node.js API.",
    ],
    stack: ["React.js", "Node.js", "Express.js", "MongoDB", "Tailwind CSS"],
    diagram: "moviease",
    result: { value: "RBAC", label: "Auth, roles and concurrent seat booking" },
  },
] as const;

export const skillGroups = [
  {
    title: "Languages",
    items: ["Python", "Go", "C++", "JavaScript"],
  },
  {
    title: "Frameworks",
    items: ["Django", "Flask", "Node.js", "Express.js", "React.js", "Tailwind CSS", "Celery"],
  },
  {
    title: "Data",
    items: ["PostgreSQL", "MongoDB", "Redis", "ChromaDB", "Vector search"],
  },
  {
    title: "Systems",
    items: ["LangChain", "RAG", "MCP", "REST APIs", "Microservices", "Distributed systems"],
  },
  {
    title: "Tooling",
    items: ["Docker", "Git", "CI/CD", "Test automation", "System design", "DSA"],
  },
] as const;

export const achievements = [
  {
    title: "LeetCode Knight",
    value: "2006",
    unit: "peak rating",
    detail: "Best contest rank 189 of 25,692.",
    site: "LeetCode",
    href: "https://leetcode.com/u/anishdev12/",
  },
  {
    title: "Codeforces Specialist",
    value: "1478",
    unit: "peak rating",
    detail: "Best contest rank 515 of 45,422.",
    site: "Codeforces",
    href: "https://codeforces.com/profile/anishdev12",
  },
] as const;

export const education = {
  school: "Punjab Engineering College, Chandigarh",
  degree: "Bachelor of Technology (B.Tech.)",
  dates: "2020 — 2024",
  grade: "CGPA 8.52 / 10",
  coursework: [
    "Data Structures and Algorithms",
    "Object-Oriented Programming",
    "Database Management Systems",
    "Operating Systems",
    "Artificial Intelligence",
    "Machine Learning",
    "Computer Networks",
  ],
  prior: {
    label: "Class XII, Rajasthan Board of Secondary Education",
    detail: "92% · 2019",
  },
} as const;
