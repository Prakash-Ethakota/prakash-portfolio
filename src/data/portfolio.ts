export interface SkillElement {
  number: number;
  symbol: string;
  name: string;
  category:
    | "Programming Languages"
    | "Web & Frontend"
    | "AI & Data Science"
    | "Tools & Version Control";
  summary: string;
  accent: string;
  glow: string;
  badgeBg: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  tagline: string;
  description: string;
  highlights: string[];
  tech: string[];
  githubUrl: string;
  gradient: string;
  accentHex: string;
  previewType: "ai-assistant" | "tic-tac-toe" | "marks-calc" | "habit-tracker";
}

export const PROFILE = {
  initials: "PE",
  name: "Prakash Ethakota",
  title: "AI/ML Student & Developer",
  tagline: "Turning ideas into intelligent solutions with Python, Java, and C.",
  subTagline: "Exploring machine learning & building real-world projects.",
  email: "prakashethakota1@gmail.com",
  github: "https://github.com/Prakash-Ethakota",
  institution: "Vishnu Institute of Technology",
  degree: "B.Tech — Artificial Intelligence & Machine Learning",
  location: "Bhimavaram, Andhra Pradesh",
  idCode: "PE-AIML-VITB",
  speechLines: [
    "Hey, I'm Prakash Ethakota.",
    "An AI/ML student & developer passionate about turning ideas into intelligent solutions.",
    "I build with Python, Java, C, and modern web technologies.",
    "Welcome to my digital space.",
  ],
};

export const FOCUS_AREAS = [
  {
    title: "Artificial Intelligence & ML",
    detail: "Exploring machine learning workflows with Python, NumPy, Pandas, and scikit-learn.",
    tag: "CORE",
  },
  {
    title: "Programming Foundations",
    detail: "Strong problem-solving in Python, Java, and C across algorithms and applications.",
    tag: "SYSTEMS",
  },
  {
    title: "Interactive Web Apps",
    detail: "Crafting clean, responsive browser experiences with HTML5, CSS3, and JavaScript.",
    tag: "FRONTEND",
  },
  {
    title: "Shipping Real Projects",
    detail: "Building practical tools—from AI coding assistants to everyday productivity apps.",
    tag: "BUILD",
  },
];

export const SKILL_CATEGORIES = [
  "All",
  "Programming Languages",
  "Web & Frontend",
  "AI & Data Science",
  "Tools & Version Control",
] as const;

export const SKILLS_PERIODIC: SkillElement[] = [
  {
    number: 1,
    symbol: "Py",
    name: "Python",
    category: "Programming Languages",
    summary: "Primary language for AI/ML experimentation, scripting, and building intelligent assistants.",
    accent: "text-amber-300 border-amber-400/35",
    glow: "hover:shadow-[0_0_28px_rgba(251,191,36,0.28)] hover:border-amber-400/80",
    badgeBg: "bg-amber-400/10 text-amber-300",
  },
  {
    number: 2,
    symbol: "Ja",
    name: "Java",
    category: "Programming Languages",
    summary: "Object-oriented programming, data structures, and structured application development.",
    accent: "text-orange-300 border-orange-400/35",
    glow: "hover:shadow-[0_0_28px_rgba(251,146,60,0.28)] hover:border-orange-400/80",
    badgeBg: "bg-orange-400/10 text-orange-300",
  },
  {
    number: 3,
    symbol: "C",
    name: "C",
    category: "Programming Languages",
    summary: "Low-level memory concepts, core algorithms, and foundational computer science.",
    accent: "text-sky-300 border-sky-400/35",
    glow: "hover:shadow-[0_0_28px_rgba(56,189,248,0.28)] hover:border-sky-400/80",
    badgeBg: "bg-sky-400/10 text-sky-300",
  },
  {
    number: 4,
    symbol: "Js",
    name: "JavaScript",
    category: "Programming Languages",
    summary: "Interactive browser logic, DOM manipulation, and dynamic web application behavior.",
    accent: "text-yellow-300 border-yellow-400/35",
    glow: "hover:shadow-[0_0_28px_rgba(250,204,21,0.28)] hover:border-yellow-400/80",
    badgeBg: "bg-yellow-400/10 text-yellow-300",
  },
  {
    number: 5,
    symbol: "H5",
    name: "HTML5",
    category: "Web & Frontend",
    summary: "Semantic document structure and accessible web interfaces.",
    accent: "text-rose-300 border-rose-400/35",
    glow: "hover:shadow-[0_0_28px_rgba(251,113,133,0.28)] hover:border-rose-400/80",
    badgeBg: "bg-rose-400/10 text-rose-300",
  },
  {
    number: 6,
    symbol: "C3",
    name: "CSS3",
    category: "Web & Frontend",
    summary: "Responsive layouts, modern styling, transitions, and clean visual polish.",
    accent: "text-blue-300 border-blue-400/35",
    glow: "hover:shadow-[0_0_28px_rgba(96,165,250,0.28)] hover:border-blue-400/80",
    badgeBg: "bg-blue-400/10 text-blue-300",
  },
  {
    number: 7,
    symbol: "Np",
    name: "NumPy",
    category: "AI & Data Science",
    summary: "Fast N-dimensional arrays, numerical computing, and vectorized operations.",
    accent: "text-cyan-300 border-cyan-400/35",
    glow: "hover:shadow-[0_0_28px_rgba(34,211,238,0.28)] hover:border-cyan-400/80",
    badgeBg: "bg-cyan-400/10 text-cyan-300",
  },
  {
    number: 8,
    symbol: "Pd",
    name: "Pandas",
    category: "AI & Data Science",
    summary: "Dataframe manipulation, cleaning, and exploratory data analysis.",
    accent: "text-indigo-300 border-indigo-400/35",
    glow: "hover:shadow-[0_0_28px_rgba(129,140,248,0.28)] hover:border-indigo-400/80",
    badgeBg: "bg-indigo-400/10 text-indigo-300",
  },
  {
    number: 9,
    symbol: "Sk",
    name: "scikit-learn",
    category: "AI & Data Science",
    summary: "Classical machine learning models, preprocessing, and model evaluation.",
    accent: "text-violet-300 border-violet-400/35",
    glow: "hover:shadow-[0_0_28px_rgba(167,139,250,0.28)] hover:border-violet-400/80",
    badgeBg: "bg-violet-400/10 text-violet-300",
  },
  {
    number: 10,
    symbol: "Gt",
    name: "Git",
    category: "Tools & Version Control",
    summary: "Branching, commit history management, and collaborative version control.",
    accent: "text-red-300 border-red-400/35",
    glow: "hover:shadow-[0_0_28px_rgba(248,113,113,0.28)] hover:border-red-400/80",
    badgeBg: "bg-red-400/10 text-red-300",
  },
  {
    number: 11,
    symbol: "Gh",
    name: "GitHub",
    category: "Tools & Version Control",
    summary: "Open-source project hosting, repositories, and collaborative workflows.",
    accent: "text-zinc-200 border-zinc-400/35",
    glow: "hover:shadow-[0_0_28px_rgba(212,212,216,0.25)] hover:border-zinc-300/80",
    badgeBg: "bg-zinc-400/10 text-zinc-200",
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "ai-coding-practice-assistant",
    title: "AI Coding Practice Assistant",
    tagline: "Guided AI-powered coding companion for beginners",
    description:
      "An AI-powered assistant that helps beginners practice coding with guided challenges and feedback.",
    highlights: [
      "Interactive guided coding challenges tailored for learners",
      "Automated feedback loop to help debug and improve solutions",
      "Built in Python with clean, modular structure",
    ],
    tech: ["Python"],
    githubUrl: "https://github.com/Prakash-Ethakota/AI-Coding-Practice-Assistant",
    gradient: "from-indigo-500/20 via-violet-500/10 to-cyan-500/20",
    accentHex: "#818cf8",
    previewType: "ai-assistant",
  },
  {
    id: "tic-tac-toe",
    title: "Tic Tac Toe",
    tagline: "Interactive browser game with crisp UI & instant state logic",
    description:
      "A simple, interactive Tic Tac Toe game with a clean UI, built for the browser.",
    highlights: [
      "Responsive 3x3 interactive game board with win/draw detection",
      "Clean, distraction-free browser interface",
      "Zero external dependencies — pure HTML, CSS, and JavaScript",
    ],
    tech: ["HTML", "CSS", "JavaScript"],
    githubUrl: "https://github.com/Prakash-Ethakota/Tic-Tac-Toe",
    gradient: "from-cyan-500/20 via-sky-500/10 to-indigo-500/20",
    accentHex: "#38bdf8",
    previewType: "tic-tac-toe",
  },
  {
    id: "student-marks-calculator",
    title: "Student Marks Calculator",
    tagline: "Fast web utility for computing and managing student marks",
    description:
      "A web-based calculator to compute and manage student marks efficiently.",
    highlights: [
      "Streamlined academic score calculation directly in the browser",
      "Clear input and result presentation for quick grade checks",
      "Lightweight, instant-loading static web architecture",
    ],
    tech: ["HTML"],
    githubUrl: "https://github.com/Prakash-Ethakota/Student-marks-calculator",
    gradient: "from-emerald-500/20 via-teal-500/10 to-cyan-500/20",
    accentHex: "#34d399",
    previewType: "marks-calc",
  },
  {
    id: "habit-tracker",
    title: "Habit Tracker",
    tagline: "Visual daily habit builder for consistent routines",
    description:
      "A simple app to track and build daily habits with a visual interface.",
    highlights: [
      "Visual daily habit tracking layout for building consistency",
      "Clean, minimal UI designed for quick everyday check-ins",
      "Crafted with semantic HTML and custom CSS styling",
    ],
    tech: ["CSS", "HTML"],
    githubUrl: "https://github.com/Prakash-Ethakota/HabitTracker",
    gradient: "from-fuchsia-500/20 via-purple-500/10 to-indigo-500/20",
    accentHex: "#e879f9",
    previewType: "habit-tracker",
  },
];

export const VERIFIED_STATS = [
  { value: 4, suffix: "", label: "Public GitHub Projects" },
  { value: 11, suffix: "", label: "Core Skills & Tools" },
  { value: 3, suffix: "", label: "Core Languages (Py, Java, C)" },
];
