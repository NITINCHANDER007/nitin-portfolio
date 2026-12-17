export interface NavItem {
  label: string;
  href: string;
}

export interface TimelineEntry {
  number: string;
  company: string;
  role: string;
  date: string;
  place: string;
  detail: string;
  bullets?: string[];
}

export interface CertificationEntry {
  number: string;
  title: string;
  issuer: string;
  date: string;
  tags: string;
  icon: "cpu" | "award" | "code" | "database";
}

export interface ProjectEntry {
  number: string;
  title: string;
  description: string;
  tags: string;
  github: string;
  live?: string;
  liveLabel?: string;
}

export const PROFILE = {
  firstName: "Nitin",
  lastName: "Chander",
  fullName: "Nitin Chander",
  roleLine: "ML Engineer / AI Systems Builder / Full-Stack",
  captionRole: "B.Tech CSE · ML & AI Systems",
  location: "Delhi, India",
  availability: "Open to internships & placements",
  email: "nitinchandra834@gmail.com",
  phone: "+91-8130489303",
  phoneHref: "tel:+918130489303",
  linkedin: "https://www.linkedin.com/in/nitin-chander-b6928120b/",
  github: "https://github.com/NITINCHANDER007",
  resume: "/Nitin-Chander-Resume.pdf",
  heroIntro:
    "I build production-grade machine learning systems, autonomous AI agents, and responsive full-stack applications — from sub-3ms fraud detection APIs and Airflow/dbt pipelines to voice interviewers and coding platforms.",
};

export const NAV_ITEMS: NavItem[] = [
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Architecture", href: "#systems" },
  { label: "Experience", href: "#experience" },
  { label: "Credentials", href: "#credentials" },
  { label: "Contact", href: "#contact" },
];

export const TIMELINE: TimelineEntry[] = [
  {
    number: "01",
    company: "Paytm",
    role: "Backend Developer Intern",
    date: "Jul 2025 — Aug 2025",
    place: "India",
    detail:
      "Backend engineering internship focused on API performance, latency optimization, and production workflow reliability.",
    bullets: [
      "Built and optimized REST APIs to improve request handling performance and latency.",
      "Debugged backend workflows and resolved production-level API issues using Postman.",
      "Validated database queries for efficient retrieval and system reliability.",
    ],
  },
  {
    number: "02",
    company: "NTPC",
    role: "Backend & Database Intern",
    date: "Jul 2024 — Aug 2024",
    place: "India",
    detail:
      "Database engineering and backend automation across enterprise operational reporting workflows.",
    bullets: [
      "Developed SQL queries for efficient data retrieval and automated backend processing.",
      "Maintained data consistency across large-scale operational reports.",
    ],
  },
  {
    number: "03",
    company: "MAIT (GGSIPU)",
    role: "B.Tech in Computer Science & Engineering",
    date: "2023 — Present",
    place: "Delhi, India · CGPA 8.0",
    detail:
      "Computer science foundation spanning Machine Learning, MLOps, Data Engineering, DSA, DBMS, and System Design.",
  },
  {
    number: "04",
    company: "Mukherji Memorial",
    role: "Class 12 (PCM)",
    date: "Completed",
    place: "Delhi, India · Score 80%",
    detail:
      "Senior secondary foundation in Physics, Chemistry, and Mathematics.",
  },
];

export const CERTIFICATIONS: CertificationEntry[] = [
  {
    number: "01",
    title: "Automation AI Accelerator: From Co-pilot to Autonomous Agent",
    issuer: "Forage · Job Simulation",
    date: "May 6, 2026",
    tags: "AUTONOMOUS AGENTS / AI WORKFLOWS / AUTOMATION",
    icon: "cpu",
  },
  {
    number: "02",
    title: "Ethics of AI",
    issuer: "University of Helsinki",
    date: "Apr 3, 2026",
    tags: "RESPONSIBLE AI / GOVERNANCE / MODEL SAFETY",
    icon: "award",
  },
  {
    number: "03",
    title: "Design Apocalypse, CBS Codefest 2.0",
    issuer: "ACM Chapter, SSCBS, University of Delhi",
    date: "Apr 10, 2026",
    tags: "PRODUCT DESIGN / HACKATHON / PROBLEM SOLVING",
    icon: "award",
  },
  {
    number: "04",
    title: "Samvedna UX Workshop",
    issuer: "DezHub India Community · Microsoft Office, Noida",
    date: "Sep 27, 2025",
    tags: "USER EXPERIENCE / INTERFACE SYSTEMS / DESIGN",
    icon: "award",
  },
  {
    number: "05",
    title: "Dynamic Programming Camp",
    issuer: "AlgoUniversity",
    date: "Completed",
    tags: "ALGORITHMS / OPTIMIZATION / COMPETITIVE CODING",
    icon: "code",
  },
  {
    number: "06",
    title: "C++ & DSA Programming",
    issuer: "Click@Career Computer Education Center",
    date: "Sep 2024 — Dec 2024",
    tags: "C++ / DATA STRUCTURES / ALGORITHMS",
    icon: "code",
  },
  {
    number: "07",
    title: "Java and MySQL Internship Program",
    issuer: "Cogent E-Services Limited",
    date: "May 2024 — Jul 2024",
    tags: "JAVA / MYSQL / BACKEND FOUNDATIONS",
    icon: "database",
  },
];

export const IMPACT_METRICS: [string, string][] = [
  ["CLASS IMBALANCE", "577:1 · 0.8424 PR-AUC · 93.44% Precision"],
  ["PRODUCTION APIs", "Paytm & NTPC Backend Internships"],
  ["MEDALLION PIPELINES", "Airflow · dbt · Databricks · Delta Lake"],
  ["SHIPPED SYSTEMS", "8+ ML, GenAI & Full-Stack Platforms"],
];

export const PROJECTS: ProjectEntry[] = [
  {
    number: "01",
    title: "Transaction Risk Scoring Engine",
    description:
      "Payment card fraud detection system serving sub-3ms real-time risk decisions with cost-sensitive XGBoost (0.8424 PR-AUC, 93.44% precision on 577:1 imbalance) and MLflow tracking.",
    tags: "PYTHON 3.11 / FASTAPI / XGBOOST / MLFLOW",
    github: "https://github.com/NITINCHANDER007/fraud_detect",
    liveLabel: "REST API",
  },
  {
    number: "02",
    title: "InterviewAI — Voice Mock Interviewer",
    description:
      "Real-time conversational voice interviewer powered by Google Gemini and Web Speech API with dynamic turn-taking, barge-in interruption handling, and rubric scorecards.",
    tags: "NEXT.JS / TYPESCRIPT / GOOGLE GEMINI / WEB SPEECH",
    github: "https://github.com/NITINCHANDER007/ai_mock",
    live: "https://aimock-teal.vercel.app",
    liveLabel: "Live Demo",
  },
  {
    number: "03",
    title: "CodeArena — Competitive Coding Platform",
    description:
      "LeetCode-style algorithmic practice platform with an in-browser Monaco Editor, automated test case runner, submission grading, and difficulty filtering.",
    tags: "NEXT.JS 15 / TYPESCRIPT / MONACO EDITOR",
    github: "https://github.com/NITINCHANDER007/CodeArena",
    live: "https://code-arena-three-iota.vercel.app",
    liveLabel: "Live Demo",
  },
  {
    number: "04",
    title: "AutoApply AI — Job Application Agent",
    description:
      "Autonomous job search and application platform using Google Gemini and Playwright to parse postings, tailor resumes, submit applications, and track Gmail confirmations.",
    tags: "PYTHON / PLAYWRIGHT / GEMINI / FASTAPI",
    github: "https://github.com/NITINCHANDER007/JOB_HUNT_CODER",
    liveLabel: "Local Agent",
  },
  {
    number: "05",
    title: "Walmart Data Engineering Pipeline",
    description:
      "Enterprise retail Medallion Architecture (Bronze → Silver → Gold) featuring CDC ingestion, modular dbt transformations, and Airflow orchestration on Databricks Delta Lake.",
    tags: "APACHE AIRFLOW / DBT / DATABRICKS / DELTA LAKE",
    github: "https://github.com/NITINCHANDER007/Walmart_Airflow_DBT_Project",
    liveLabel: "Pipeline DAG",
  },
  {
    number: "06",
    title: "Best Price Finder — Price Tracker",
    description:
      "Smart shopping web app analyzing historical price volatility across e-commerce platforms, flagging artificial discount markups, and triggering automated price alerts.",
    tags: "PYTHON / FLASK / PANDAS / BEAUTIFULSOUP",
    github: "https://github.com/NITINCHANDER007/Best-Price-Finder",
    liveLabel: "Flask App",
  },
  {
    number: "07",
    title: "NextWatch — Streaming Discovery",
    description:
      "Responsive movie and media discovery platform with TMDB REST API integration, genre filtering, fuzzy search, bookmarking, and trailer playback.",
    tags: "REACT / TAILWIND CSS / TMDB API / VERCEL",
    github: "https://github.com/NITINCHANDER007/next_watch",
    live: "https://nextwatch-eta.vercel.app",
    liveLabel: "Live Demo",
  },
  {
    number: "08",
    title: "LearnForge — Developer Learning Hub",
    description:
      "Markdown-driven technical curriculum platform built with Flask featuring syntax highlighting, hierarchical lesson navigation, and progress tracking.",
    tags: "PYTHON / FLASK / MARKDOWN / JAVASCRIPT",
    github: "https://github.com/NITINCHANDER007/learnforge-learning-platform",
    liveLabel: "Flask Platform",
  },
];

export const WORKFLOW_STEPS = [
  "Data ingestion",
  "Feature engineering",
  "Model training",
  "Leak-free eval",
  "FastAPI serving",
  "Airflow & dbt",
  "AI agent loops",
  "Full-stack UI",
];

export const TOOL_STRIP = [
  "FastAPI",
  "XGBoost",
  "MLflow",
  "Google Gemini",
  "Apache Airflow",
  "dbt",
  "Databricks",
  "Playwright",
  "Next.js",
];

export const STACK_GROUPS: [string, string][] = [
  ["Languages", "Python, TypeScript, JavaScript, C++, SQL"],
  [
    "ML & MLOps",
    "XGBoost, Scikit-Learn, FastAPI, MLflow, Imbalanced Classification, Docker, Pytest",
  ],
  [
    "Applied AI & GenAI",
    "Google Gemini, Web Speech API, Playwright Automation, Prompt Engineering, Sentence Transformers",
  ],
  [
    "Data Engineering",
    "Apache Airflow, dbt, Databricks, Delta Lake, Pandas, NumPy, Power BI",
  ],
  [
    "Frontend & Web",
    "Next.js, React.js, Tailwind CSS, Flask, Monaco Editor, REST APIs",
  ],
  [
    "Core CS",
    "DSA, OOP, DBMS, System Design, Operating Systems, Git / GitHub",
  ],
];

export const PRINCIPLES = [
  "Latency is a feature — models only matter if they serve fast and reliably in production.",
  "Data hygiene beats clever tricks: leak-free splits and clean pipelines define real accuracy.",
  "Precision under imbalance matters more than vanity accuracy on synthetic benchmarks.",
  "AI agents are strongest when paired with deterministic validation and clear fallback paths.",
  "Great engineering connects every layer — from raw ingestion to the interface a user touches.",
];
