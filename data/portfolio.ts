// ============================================================================
// CENTRAL PORTFOLIO DATA — ABHILASH THILAKSHANA
// Edit this single file to update all personal info, links, projects, skills,
// education, and certifications without touching any UI components.
// ============================================================================

export type ProjectBadge = "AI & Full-Stack" | "Full-Stack Web" | "Game Dev";
export type ProjectFilterCategory = "All" | "Game Development" | "Web & Software";
export type SkillIconKey = "gamepad" | "cpu" | "globe" | "wrench";

export interface NavLink {
  label: string;
  href: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  badge: ProjectBadge;
  category: Exclude<ProjectFilterCategory, "All">;
  period: string;
  status?: "Under Development";
  summary: string;
  techStack: string[];
  thumbnail: string;
  thumbnailAlt: string;
  sourceUrl: string;
}

export interface AdditionalProjectItem {
  id: string;
  title: string;
  badge: ProjectBadge;
  category: Exclude<ProjectFilterCategory, "All">;
  period: string;
  status?: "Under Development";
  description: string;
  techStack: string[];
  sourceUrl?: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  icon: SkillIconKey;
  skills: string[];
}

export interface EducationItem {
  id: string;
  level: string;
  degree: string;
  honours?: string;
  institution: string;
  period: string;
  location: string;
  summary: string;
  highlights: string[];
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  year: string;
  credentialUrl?: string;
}

export const SITE_META = {
  title: "Abhilash Thilakshana — AI, Full-Stack & Game Developer",
  description:
    "Portfolio of Abhilash Thilakshana, a BSc (Hons) Computer Science graduate specializing in AI/Computer Vision, full-stack web development, and Unity / 3D game development.",
};

export const NAV_LINKS: NavLink[] = [
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];

export const PERSONAL_INFO = {
  fullName: "Abhilash Thilakshana",
  navBrand: "abhilash.dev",
  avatar: "/images/profile.jpg",
  avatarAlt: "Portrait of Abhilash Thilakshana",
  role: "Computer Science Graduate | AI, Full-Stack & Game Developer",
  availability: "Open to Software, AI & Game Dev Roles • Kalutara, Sri Lanka",
  bio: "BSc (Hons) in Computer Science graduate experienced across the full delivery cycle—from dataset preparation and deep-learning model training to production web applications and cloud deployment. I build explainable computer vision systems, client-delivered full-stack platforms, and real-time 3D games in Unity and Three.js.",
  email: "abhilashthilakshana129@gmail.com",
  location: "Kalutara, Sri Lanka",
  languages: ["English", "Sinhala"],
  cvUrl: "/cv.pdf",
  socials: {
    github: "https://github.com/abhilash433",
  },
};

export const PROJECT_FILTERS: ProjectFilterCategory[] = [
  "All",
  "Game Development",
  "Web & Software",
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "skyguard-runway-detection",
    title: "SkyGuard — Explainable Runway Crack Detection",
    badge: "AI & Full-Stack",
    category: "Web & Software",
    period: "2026 • Final-Year Research Project",
    summary:
      "Built an explainable drone-imagery inspection system to accurately localize runway surface cracks while rejecting out-of-domain uploads through a custom scene-gating classifier. Trained YOLO26x on 1,000+ Roboflow-labelled images (0.995 mAP@50, 0.949 recall) with Grad-CAM/EigenCAM and LIME explanations inside a FastAPI & Firebase web app deployed on Hugging Face Docker Space and Netlify.",
    techStack: ["Python", "YOLO26x", "Grad-CAM & LIME", "FastAPI", "Firebase", "Docker"],
    thumbnail: "/images/projects/skyguard.svg",
    thumbnailAlt: "SkyGuard explainable runway crack detection system preview",
    sourceUrl:
      "https://github.com/abhilash433/SkyGuard---Explainable-Runway-Crack-Detection",
  },
  {
    id: "og-agency-platform",
    title: "O.G. Agency Recruitment & Visa Platform",
    badge: "Full-Stack Web",
    category: "Web & Software",
    period: "Jun 2026 — Aug 2026 • Agile Team",
    summary:
      "Delivered a three-part client recruitment and visa processing ecosystem within a five-person Agile team across ten sprints, owning Gantt scheduling, daily logs, and Earned Value Analysis. Engineered the public website (Gallery, About, Blog, Terms), five admin dashboard modules, and the customer status and document PWA powered by Firebase.",
    techStack: ["React", "Next.js", "Firebase", "Firestore", "PWA", "Agile / Scrum"],
    thumbnail: "/images/projects/og-agency.svg",
    thumbnailAlt: "O.G. Agency recruitment and visa processing platform preview",
    sourceUrl: "https://github.com/perera99-msd/O.G.-Agency-Infrastructure",
  },
  {
    id: "down-focus-unity",
    title: "Down Focus — Arcade Racing & Character Prototype",
    badge: "Game Dev",
    category: "Game Development",
    period: "2026 • Personal Project",
    status: "Under Development",
    summary:
      "Migrated a full 3D environment asset set to Unity's Universal Render Pipeline (URP) to build a responsive arcade racer with responsive vehicle physics and clean race flow. Implemented a custom Rigidbody vehicle controller, smooth chase camera, lap race manager, and a third-person Mixamo humanoid character controller driven by an Animator state machine.",
    techStack: ["Unity 6.5", "C#", "URP", "Rigidbody Physics", "Mixamo", "Animator"],
    thumbnail: "/images/projects/down-focus.svg",
    thumbnailAlt: "Down Focus Unity 6.5 arcade racing game preview",
    // [UPDATE WITH YOUR REPOSITORY LINK]
    sourceUrl: "https://github.com/abhilash433",
  },
  {
    id: "relic-rush-3d",
    title: "Relic Rush — 3D Endless Running Game",
    badge: "Game Dev",
    category: "Game Development",
    period: "2026 • University Project",
    summary:
      "Built a browser-based 3D endless runner delivering real-time graphics and arcade responsiveness directly on the web with zero installation overhead. Combined React 19, Three.js, React Three Fiber, a post-processing effect pipeline, Zustand game state, Firebase services, and automated Playwright browser tests deployed via Vite and Netlify.",
    techStack: ["React 19", "Three.js", "React Three Fiber", "Zustand", "Firebase", "Playwright"],
    thumbnail: "/images/projects/relic-rush.svg",
    thumbnailAlt: "Relic Rush 3D endless running web game preview",
    sourceUrl: "https://github.com/abhilash433/Relic-Rush_Endless-game",
  },
];

export const ADDITIONAL_PROJECTS: AdditionalProjectItem[] = [
  {
    id: "anuradha-hardware",
    title: "Anuradha Hardware — Store & Inventory Platform",
    badge: "Full-Stack Web",
    category: "Web & Software",
    period: "Team Project",
    description:
      "Collaborative full-stack web application built for Anuradha Hardware to streamline product catalog management, customer orders, and hardware store operations.",
    techStack: ["React", "Node.js", "JavaScript", "REST APIs", "Database"],
    sourceUrl: "https://github.com/perera99-msd/Anuradha-Hardware",
  },
  {
    id: "ai-age-estimation",
    title: "AI Age Estimation System",
    badge: "AI & Full-Stack",
    category: "Web & Software",
    period: "2026 • Personal Project",
    status: "Under Development",
    description:
      "Currently developing a deep-learning computer vision system to estimate age from facial imagery, combining face detection preprocessing, neural network inference, and a lightweight web interface.",
    techStack: ["Python", "Deep Learning", "Computer Vision", "FastAPI"],
    // [UPDATE WITH YOUR REPOSITORY LINK WHEN READY]
    sourceUrl: "https://github.com/abhilash433",
  },
  {
    id: "cursed-island-unity",
    title: "Cursed Island — First-Person Survival Controller",
    badge: "Game Dev",
    category: "Game Development",
    period: "2026 • Personal Project",
    description:
      "Engineered a modular first-person survival game controller in Unity 6.7 and C# integrated with a Mixamo humanoid rig for responsive movement and animation playback.",
    techStack: ["Unity 6.7", "C#", "First-Person Controller", "Mixamo"],
    sourceUrl: "https://github.com/hiranhs/Survival_Game",
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "ai-cv",
    title: "AI & Computer Vision",
    subtitle: "Dataset engineering, object detection, and explainable deep learning",
    icon: "cpu",
    skills: [
      "Deep Learning & Computer Vision",
      "Object Detection (YOLO)",
      "Explainable AI (Grad-CAM, LIME)",
      "Python",
      "Roboflow",
    ],
  },
  {
    id: "game-dev",
    title: "Game Engines & 3D Graphics",
    subtitle: "Unity gameplay controllers, URP pipelines, and real-time browser 3D",
    icon: "gamepad",
    skills: [
      "Unity Game Development",
      "C#",
      "URP",
      "Three.js",
      "React Three Fiber",
      "Zustand",
    ],
  },
  {
    id: "web-backend",
    title: "Web & Backend",
    subtitle: "Full-stack interfaces, REST APIs, PWAs, and NoSQL cloud backends",
    icon: "globe",
    skills: [
      "Next.js",
      "React",
      "JavaScript",
      "Node.js",
      "FastAPI & REST API Design",
      "MongoDB",
      "Firebase",
      "Firestore",
      "Tailwind CSS",
    ],
  },
  {
    id: "tools-workflow",
    title: "Tools & Workflow",
    subtitle: "Containerized deployment, automated testing, and Agile delivery",
    icon: "wrench",
    skills: [
      "Docker & Cloud Deployment",
      "Agile / Scrum Planning",
      "Git & GitHub",
      "Netlify",
      "Hugging Face Spaces",
      "Playwright",
    ],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    id: "bsc-cs-bedfordshire",
    level: "Undergraduate Degree",
    degree: "BSc (Hons) in Computer Science",
    honours: "Second Class Upper Division (2:1)",
    institution: "University of Bedfordshire",
    period: "2025 — 2026",
    location: "United Kingdom (Awarding Body)",
    summary:
      "Completed an honours degree across the full software delivery lifecycle, culminating in the SkyGuard final-year explainable computer vision research project and an Agile client-delivered recruitment platform.",
    highlights: [
      "Deep Learning & Computer Vision",
      "Explainable AI (Grad-CAM & LIME)",
      "Full-Stack Web & Cloud Deployment",
      "Agile / Scrum Project Management",
    ],
  },
  {
    id: "hnd-cs-sliit",
    level: "Higher National Diploma",
    degree: "Higher National Diploma in Computer Science",
    institution: "SLIIT City Uni",
    period: "2023 — 2025",
    location: "Colombo, Sri Lanka",
    summary:
      "Built core foundations in software engineering, data structures, databases, object-oriented programming, and interactive web and 3D application development.",
    highlights: [
      "Software Engineering Principles",
      "Object-Oriented Programming (C#, Python, JS)",
      "Databases & REST API Architecture",
      "Interactive 3D & Web Applications",
    ],
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: "cert-gamora-2026",
    title: "GAMORA 2026",
    issuer: "Certification / Event Recognition",
    year: "2026",
  },
  {
    id: "cert-ieee-icac-2026",
    title: "IEEE ICAC 2026",
    issuer: "International Conference on Advancements in Computing",
    year: "2026",
  },
];

export const CONTACT_INFO = {
  heading: "Let's build something together",
  subheading:
    "Whether you're hiring for a software engineering, AI/computer vision, or game development role—or want to collaborate on a project—feel free to reach out.",
};
