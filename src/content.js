// Shared copy and data for the redesign variants (src/variants/*).
// Em dashes removed on purpose; keep it that way when editing.

export const NAV_LINKS = [
  { id: "about", label: "About" },
  { id: "research", label: "Research" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
];

export const SECTION_IDS = NAV_LINKS.map((l) => l.id);

export const PROFILE = {
  name: "Cadence Anderson",
  role: "Software engineer · CSed research",
  tagline:
    "I build full-stack software and research how learning systems can provide better feedback.",
  seeking: "Seeking Summer 2027 internships and research roles",
  email: "cadence.anderson88@gmail.com",
  github: "https://github.com/CadenceElaina",
  linkedin: "https://www.linkedin.com/in/cadence-anderson-7a6a6737a/",
  resume: "/swe_resume.pdf",
};

export const HIGHLIGHTS = [
  { label: "Research", value: "CS education and adaptive learning systems" },
  { label: "Studying", value: "B.S. Computer Science (Data Science), UNC Charlotte, Spring 2027" },
  { label: "Previously", value: "Six years in financial services, teller to financial advisor" },
  { label: "Seeking", value: "Summer 2027 SWE internships and research positions" },
];

export const ABOUT = [
  "My current focuses are undergraduate research in CS education and adaptive learning systems, preparing for technical interviews, and applying my coursework to work I find meaningful.",
  "Before this I spent six years in financial services, progressing from teller to financial advisor. I managed client relationships, executed trades, and drove process improvements adopted by 200+ advisors nationally.",
  "In early 2026 I returned to UNCC full-time to finish my degree. The switch started earlier: I'd already completed the University of Helsinki's Java MOOC and Full Stack Open and built multiple full-stack apps.",
];

// Research copy is the LinkedIn bio verbatim (em dash swapped for commas).
// Only `title` and the thread titles are added labels.
// Coursework with course codes (from the unofficial transcript). `current` is the
// in-progress term: move finished courses into `completed` (or drop them) each term.
export const COURSES = {
  completed: [
    { code: "ITSC 2214", title: "Data Structures & Algorithms" },
    { code: "ITSC 2175", title: "Logic & Algorithms" },
    { code: "ITSC 3160", title: "Database Design & Implementation" },
    { code: "MATH 1241/1242", title: "Calculus I & II" },
  ],
  current: {
    term: "Fall 2026",
    items: [
      { code: "ITSC 3155", title: "Software Engineering" },
      { code: "ITIS 4166", title: "Backend Application Development" },
      { code: "ITSC 2181", title: "Introduction to Computer Systems" },
      { code: "MATH 2164", title: "Matrices & Linear Algebra" },
      { code: "STAT 2122", title: "Intro to Probability & Statistics" },
      { code: "ITSC 3688", title: "Computing and AI: Ethics, Society & Communication" },
    ],
  },
};

export const RESEARCH = {
  status: "Undergraduate research · UNC Charlotte",
  title: "Finding where students get stuck",
  lead: "Problem decomposition is a foundational skill needed for programming and CS applications. Understanding where the gap is for students, whether procedural (concepts, logic), declarative (syntax, facts), or both, enables learning systems to direct them to appropriate practice and explanations.",
  threads: [
    {
      title: "Prerequisite models",
      body: "I'm working on prerequisite models that map to the requirements of solving problems within a course, paired with labels on each problem for the procedural and declarative skills it takes to solve.",
    },
    {
      title: "Knowledge tracing",
      body: "Combined with knowledge tracing methods, that structure can potentially identify where a student's gaps are. Once the gaps and misconceptions are named, the feedback and direction a system provides can actually target them.",
    },
    {
      title: "LLM-assisted feedback",
      body: "Instructors and TAs can't meet every student's needs at every moment. I'm interested in where LLMs fit into that shortfall and how to make the process iterative to keep students engaged. While LLMs cannot replace instructor assistance, they may be effective in identifying students' gaps, providing adequate feedback, and escalating to the appropriate resource when appropriate.",
    },
  ],
  principle:
    "The goal I keep coming back to is engagement and resilience ahead of optimal strategy. Any practice is better than none.",
  closing:
    "So much more goes into the process and there are countless factors at play simultaneously, but I hope my efforts move the needle in a positive direction.",
};

// `stack` is ordered top layer first (what the user touches) down to the foundation.
export const PROJECTS = [
  {
    id: "finch",
    title: "Finch",
    featured: true,
    category: "Fintech · AI",
    summary: "Market intelligence dashboard with live quotes, AI briefings, and portfolio tracking on one screen.",
    stats: [
      { value: "~100ms", label: "time to first byte" },
      { value: "5", label: "quote providers, chosen per request" },
      { value: "6", label: "AI models in the fallback chain" },
    ],
    bullets: [
      "~100ms TTFB via Vercel Cron + Redis pre-warming and edge caching; each request picks its quote provider (Alpha Vantage for end-of-day data, three Yahoo feeds intraday), each behind its own circuit breaker, with keys kept server-side",
      "Six-model AI chain: Gemini 2.5 Flash with Google Search, then Gemini 3.x, Groq, OpenRouter, and a self-hosted Ollama model on my desktop over Tailscale Funnel, serialized and rate-limited in Redis; every answer names the model that wrote it",
      "One-screen dashboard: auto-rotating carousel cards, instant search across 565 S&P 500, Nasdaq-100 and ETF symbols, drag-to-reorder watchlists, and a news front page with live ticker chips",
    ],
    stack: [
      { layer: "Client", items: ["React", "TypeScript", "Vite", "TanStack Query"] },
      { layer: "Server", items: ["Vercel Functions", "Node.js", "Redis"] },
      { layer: "AI", items: ["Gemini", "Groq", "OpenRouter", "Ollama"] },
      { layer: "Hosting", items: ["Vercel", "Vercel Cron", "Tailscale Funnel"] },
    ],
    github: "https://github.com/CadenceElaina/finch",
    live: "https://finch-jade.vercel.app/",
    video: "https://youtu.be/17KT8b5eZ8M",
    images: ["/finch-home.webp", "/finch-search.webp", "/finch-quote.webp", "/finch-news.webp", "/finch-portfolio.webp", "/finch-light.webp"],
  },
  {
    id: "aurora",
    title: "Aurora",
    featured: true,
    category: "Learning tool",
    summary:
      "Spaced repetition for LeetCode interview prep. Solve a problem, rate your recall, and Aurora schedules your next review.",
    stats: [
      { value: "FSRS", label: "modified scheduling algorithm" },
      { value: "4", label: "weighted readiness factors" },
      { value: "18", label: "problem categories tracked" },
    ],
    bullets: [
      "Modified FSRS algorithm with custom stability updates: outcome multipliers and retrievability-decay modifiers calibrated to coding problem retention patterns",
      "0–100 composite readiness score weighting coverage (30%), retention (40%), category balance (20%), and consistency (10%) to project interview-day capacity via day-by-day simulation",
      "Free and open source, with GitHub webhook sync for automatic submission tracking and a timed mock interview mode built from your weakest categories",
    ],
    stack: [
      { layer: "App", items: ["Next.js", "TypeScript", "Tailwind CSS"] },
      { layer: "ORM", items: ["Drizzle"] },
      { layer: "Database", items: ["PostgreSQL", "Supabase"] },
    ],
    github: "https://github.com/CadenceElaina/aurora",
    live: "https://aurora-ascent.vercel.app/",
    video: "https://youtu.be/lsM-h6kZLMI",
    images: ["/aurora1.webp", "/aurora2.webp"],
  },
  {
    id: "tack",
    title: "Tack",
    featured: false,
    category: "Homelab · AI agents",
    summary:
      "A desktop sticky note that grew into a home server: Canvas deadlines, cross-machine sync, and a Discord bot I can text from my phone. I designed it and directed the build; Claude Code wrote the implementation.",
    stats: [
      { value: "3B", label: "local model routes every message" },
      { value: "0", label: "servers needed for sync" },
      { value: "1,000+", label: "behaviour checks" },
    ],
    bullets: [
      "Discord bot classifies each DM with a small local model (Ollama) constrained to JSON; deadlines and grades are answered by deterministic handlers with no LLM call, and only open-ended questions go to Claude Code running inside my notes vault",
      "Record-level sync across machines through a private GitHub repo: every record carries an edit timestamp, deletes leave tombstones, and the newer copy wins per record instead of per file",
      "Canvas integration over the calendar feed and REST API drives an 8h/4h/2h/1h urgency ladder; the phone ingest endpoint binds only to the Tailscale address, so it is never exposed on a public network",
    ],
    stack: [
      { layer: "Interface", items: ["GTK (PyGObject)", "GNOME Shell extension", "Discord bot"] },
      { layer: "Routing", items: ["Ollama (3B)", "Claude Code"] },
      { layer: "Data", items: ["Canvas API", "GitHub API"] },
      { layer: "Host", items: ["ThinkPad T480s", "Fedora", "Tailscale"] },
    ],
    tested: ["behaviour tests", "intent-routing eval"],
    github: null,
    live: null,
    video: null,
    images: ["/tack1.webp", "/tack2.webp", "/tack3.webp", "/tack4.webp"],
  },
  {
    id: "journal",
    title: "Journal",
    featured: false,
    category: "Security · Testing",
    summary: "Full-stack journaling app with production-grade auth and 59 integration tests.",
    stats: [
      { value: "59", label: "integration tests" },
      { value: "TOTP", label: "2FA with hashed backup codes" },
      { value: "3-tier", label: "cross-tab token sync" },
    ],
    bullets: [
      "JWT access/refresh token rotation with cross-tab sync via 3-tier fallback (Web Locks API → BroadcastChannel → localStorage)",
      "TOTP 2FA with hashed backup codes, account lockout, Helmet.js headers, rate limiting, and input sanitization on all endpoints",
      "59 integration tests covering authorization enforcement, token invalidation, and pagination edge cases",
    ],
    stack: [
      { layer: "Client", items: ["React"] },
      { layer: "Server", items: ["Node.js", "Express", "JWT", "Helmet.js"] },
      { layer: "Database", items: ["MongoDB"] },
    ],
    tested: ["Jest", "Supertest"],
    github: "https://github.com/CadenceElaina/journal",
    live: "https://journal-yje6.onrender.com/auth/login",
    video: "https://youtu.be/0oOCY7_ohQY",
    images: ["/journal.webp", "/journal1.webp", "/journal2.webp", "/journal3.webp"],
  },
  {
    id: "vireofi",
    title: "VireoFi",
    featured: false,
    category: "Personal finance",
    summary: "Self-hosted personal finance dashboard with multi-stage bank statement import.",
    stats: [
      { value: "4-tier", label: "merchant matcher" },
      { value: "CSV + PDF", label: "imports with duplicate detection" },
      { value: "3", label: "Dockerized services" },
    ],
    bullets: [
      "4-tier cascading merchant matcher (raw-description → exact-description → name-inclusion → keyword-scoring) with per-rule amount-range conditions",
      "Transaction fingerprinting for duplicate detection across CSV and PDF imports with format-specific parsers",
      "3-service Dockerized deployment (MongoDB, Express backend, Nginx reverse proxy)",
    ],
    stack: [
      { layer: "Client", items: ["React", "Chart.js"] },
      { layer: "Proxy", items: ["Nginx"] },
      { layer: "Server", items: ["Node.js", "Express"] },
      { layer: "Database", items: ["MongoDB"] },
      { layer: "Runtime", items: ["Docker"] },
    ],
    github: "https://github.com/CadenceElaina/vireofi",
    live: null,
    video: null,
    images: [
      "/vireo1.webp",
      "/vireofi4.webp",
      "/old-vireofi1.webp",
      "/old-vireofi2.webp",
      "/old-vireofi3.webp",
      "/old-vireo1.webp",
      "/old-vireo2.webp",
      "/old-vireo3.webp",
    ],
  },
];

// Work that is still being built. No demo or source links, and the copy stays at
// the level of what each one is for, never how it works. Screenshots use sample data.
export const IN_DEVELOPMENT = [
  {
    id: "youos",
    title: "youOS",
    category: "Personal AI · In development",
    summary: "A personal system that learns how I work, across my computers.",
    bullets: [
      "One dashboard for the day: what needs my attention, what is coming up, and what I was in the middle of",
      "Runs on my own machines and uses local models where they do the job well",
      "The goal is help that gets more useful the longer I use it, while I stay in charge of what changes",
      "I design it and direct the build, with AI coding agents writing much of the code",
    ],
    stack: [
      { layer: "Interface", items: ["Web dashboard", "GNOME desktop"] },
      { layer: "Core", items: ["Python", "JavaScript", "SQLite"] },
      { layer: "Host", items: ["Linux"] },
    ],
    images: ["/youos1.webp", "/youos2.webp"],
  },
  {
    id: "litscope",
    title: "litscope",
    category: "Research tooling · In development",
    summary: "A tool for working through a large body of literature and seeing where the evidence is thin.",
    bullets: [
      "Gathers papers from open scholarly sources and organizes them around the questions a project depends on",
      "Shows the shape of what has been collected: which areas are well covered and which still have gaps",
      "Built to support my own reading and judgement, not to replace it",
    ],
    stack: [
      { layer: "Tool", items: ["Python", "Command line"] },
      { layer: "Views", items: ["HTML", "JavaScript"] },
    ],
    images: ["/litscope1.webp", "/litscope2.webp"],
  },
];

export const PROJECT_ANCHORS = PROJECTS.map((p) => `project-${p.id}`);
export const DEV_ANCHORS = IN_DEVELOPMENT.map((p) => `project-${p.id}`);

export const SKILLS = [
  { category: "Languages", items: ["JavaScript (ES6+)", "TypeScript", "Java", "Python", "SQL"] },
  { category: "Frontend", items: ["React", "Next.js", "Vite", "Tailwind CSS"] },
  { category: "Backend", items: ["Node.js", "Express", "REST APIs"] },
  { category: "Databases", items: ["MongoDB", "PostgreSQL", "Redis"] },
  { category: "Tools & Platforms", items: ["Git", "Docker", "Linux/Unix", "Vercel"] },
  { category: "Testing", items: ["Jest", "Supertest"] },
];

export const CONTACT_BLURB =
  "I'm seeking software engineering internships for Summer 2027 and research positions. If you're working on something interesting, especially in learning systems, CS education, or data, I'd love to connect.";
