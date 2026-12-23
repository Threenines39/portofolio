/**
 * DATA TERPUSAT PORTFOLIO
 * ------------------------------------------------------------------
 * Semua isi website diambil dari file ini. Isinya mengikuti CV
 * (docs/Threenines L Lubis_1.pdf). Saat CV berubah, cukup ganti nilai
 * di bawah — komponen tidak perlu disentuh.
 *
 * Gambar/video: isi `src` dengan path di folder /public (mis. "/images/foto.jpg").
 * Jika `src` dikosongkan, komponen otomatis menampilkan placeholder bergradasi.
 */

export type Media = {
  type: "image" | "video";
  src?: string;
  caption: string;
};

export const profile = {
  name: "Threenines Laurenz Lubis",
  firstName: "Threenines",
  initials: "INES", // teks tali lanyard
  navCta: "Hire Me", // teks tombol kanan navbar
  role: "UI/UX & System Analyst",
  university: "Institut Teknologi Del",
  universityShort: "IT Del",
  location: "Laguboti, Indonesia",
  email: "threenineslaurenzlubis@gmail.com",
  cvUrl: "/Threenines-Laurenz-Lubis-CV.pdf",
  photo: undefined as string | undefined, // foto Intro (landscape)
  cardPhoto: undefined as string | undefined, // foto di ID card 3D (portrait)
  cardLabel: "UI/UX & SYSTEM ANALYST",
  available: true,
  availabilityText: "Open to UI/UX, system analysis & QA internships",
  intro:
    "Diploma 3 Information Technology student at Institut Teknologi Del. I analyse system requirements, design user flows, wireframes and interfaces, and test that what gets built actually works.",
  rolePills: ["UI/UX Design", "System Analysis", "Software Testing"],
  heroRoles: ["UI/UX Designer", "System Analyst", "Software Tester", "IT Student @ IT Del"],
  tagline: "Designing clear flows and interfaces — and testing that they work.",
  socials: {
    linkedin: "https://www.linkedin.com/in/threenines-lubis-83297036a/",
    instagram: "https://www.instagram.com/threenines39?cnvx=dzgycDVhdXNiYzlr",
    github: "https://github.com/Threenines39",
  },
};

export const navLinks = [
  { label: "About", href: "#about", icon: "user" },
  { label: "Highlights", href: "#tour", icon: "box" },
  { label: "Skills", href: "#skills", icon: "sparkles" },
  { label: "Projects", href: "#projects", icon: "folder" },
  { label: "Experience", href: "#experience", icon: "briefcase" },
  { label: "Contact", href: "#contact", icon: "mail" },
] as const;

export const heroWidgets = [
  { label: "Requirement Analysis", eyebrow: "Analysis", icon: "chart", pos: "left-[3%] top-[44%]", delay: 0 },
  { label: "Wireframing", eyebrow: "", icon: "", pos: "left-[5%] top-[66%]", delay: 0.6, pill: true },
  { label: "User Flow Design", eyebrow: "UI/UX", icon: "brain", pos: "left-[4%] top-[76%]", delay: 1.2 },
  { label: "Database Design", eyebrow: "Data", icon: "database", pos: "right-[5%] top-[18%]", delay: 0.3 },
  { label: "Figma", eyebrow: "", icon: "", pos: "right-[11%] top-[31%]", delay: 0.9, pill: true },
  { label: "Prototyping", eyebrow: "", icon: "", pos: "right-[4%] top-[42%]", delay: 1.5, pill: true },
  { label: "Katalon Studio", eyebrow: "Testing", icon: "code", pos: "right-[5%] top-[72%]", delay: 0.45 },
];

export const marqueeTopics = [
  "UI/UX Design",
  "User Flow Design",
  "Wireframing & Prototyping",
  "Requirement Analysis",
  "System Documentation",
  "Database Design",
  "Software Testing",
];

export const bentoStats = [
  { value: "3.15", suffix: " / 4.00", label: "Overall GPA", sub: "Institut Teknologi Del", icon: "graduation" },
  { value: "D3 IT", label: "Diploma 3", sub: "Information Technology · 2024 – 2027", icon: "code" },
  { value: "6", label: "Academic Projects", sub: "Web · Mobile · OOP application", icon: "folder" },
  { value: "UI/UX Design", label: "Design Skill", sub: "Figma · Wireframing · Prototyping", icon: "brain" },
  { value: "Software Testing", label: "Technical Skill", sub: "Manual · Functional · Katalon Studio", icon: "message" },
  { value: "2", label: "Certifications", sub: "AWS · Oracle", icon: "award" },
];

export const bio = [
  {
    title: "Who I Am",
    text: "I'm Threenines Laurenz Lubis, a Diploma 3 Information Technology student at Institut Teknologi Del, expected to graduate in September 2027.",
  },
  {
    title: "What I Do",
    text: "I work between users and the system: analysing requirements, mapping the workflow and feature structure, designing the database, and turning it into user flows, wireframes and interfaces.",
  },
  {
    title: "How I Work",
    text: "I like checking my own work. On recent projects I wrote and ran test scenarios in Katalon Studio, then improved features and the interface based on the test results and user feedback.",
  },
  {
    title: "Where I'm Heading",
    text: "Growing as a UI/UX designer and system analyst on a real product team, where design, analysis and quality assurance come together.",
  },
];

/** `icon` = posisi ilustrasi di /milestone-illustrations.webp:
 * 0 awan, 1 database, 2 piala, 3 buku & pena, 4 toga, 5 medali. */
export const milestones = [
  {
    title: "Diploma 3 Information Technology",
    year: "2024 – 2027",
    desc: "Institut Teknologi Del · overall GPA 3.15 / 4.00 (expected Sep 2027).",
    icon: 4,
    image: undefined as string | undefined,
  },
  {
    title: "Oracle AI Database Certified Foundations Associate",
    year: "2026",
    desc: "Oracle University · valid Sep 2026 – Sep 2028.",
    icon: 1,
    image: undefined as string | undefined,
  },
  {
    title: "AWS Certified Cloud Practitioner",
    year: "2026",
    desc: "Amazon Web Services · valid Nov 2026 – Nov 2029.",
    icon: 0,
    image: undefined as string | undefined,
  },
  {
    title: "UX Design Competition — IT Creative Competition",
    year: "2026",
    desc: "Participant · built the initial user flow, low-fidelity wireframes and UI.",
    icon: 3,
    image: undefined as string | undefined,
  },
];

/** Logo diambil dari simpleicons CDN berdasarkan `slug`.
 * Kosongkan slug untuk ikon teks; `abbr` mengatur teksnya (default: huruf pertama). */
export type Skill = { name: string; slug: string; abbr?: string };

export const skillsRowA: Skill[] = [
  { name: "Figma", slug: "figma" },
  { name: "Katalon Studio", slug: "", abbr: "K" },
  { name: "Git", slug: "git" },
  { name: "GitHub", slug: "github" },
  { name: "VS Code", slug: "", abbr: "VS" },
  { name: "Trello", slug: "trello" },
  { name: "ClickUp", slug: "clickup" },
  { name: "Canva", slug: "", abbr: "Ca" },
  { name: "Adobe Photoshop", slug: "", abbr: "Ps" },
];
export const skillsRowB: Skill[] = [
  { name: "PHP", slug: "php" },
  { name: "Laravel", slug: "laravel" },
  { name: "Python", slug: "python" },
  { name: "JavaScript", slug: "javascript" },
  { name: "Flutter", slug: "flutter" },
  { name: "HTML", slug: "html5" },
  { name: "CSS", slug: "css" },
  { name: "MySQL", slug: "mysql" },
  { name: "PostgreSQL", slug: "postgresql" },
];

/** Kelompok keahlian persis seperti bagian "Technical Skills" di CV. */
export const skillGroups = [
  { title: "UI/UX Design", icon: "brain", items: ["User Interface Design", "Wireframing", "Prototyping", "User Flow Design"] },
  { title: "System Analysis", icon: "chart", items: ["Requirement Analysis", "System Flow Design", "Feature Structure Design", "System Documentation"] },
  { title: "Software Testing", icon: "code", items: ["Manual Testing", "Functional Testing", "Test Scenario Design"] },
  { title: "Database", icon: "database", items: ["MySQL", "PostgreSQL", "Database Design"] },
  { title: "Additional Skills", icon: "users", items: ["Agile Development", "Problem Solving", "Team Collaboration", "Communication"] },
  { title: "Languages", icon: "globe", items: ["Indonesian", "English"] },
];

export const projectCategories = ["All", "UI/UX Design", "System Analysis", "Software Testing"] as const;
export type ProjectCategory = Exclude<(typeof projectCategories)[number], "All">;

export type Project = {
  id: string;
  title: string;
  categories: ProjectCategory[];
  period: string;
  stack: string[];
  thumbnail?: string;
  kpis: { value: string; label: string; desc: string }[];
  overview: string;
  contributions: string[];
  skills: string[];
  github?: string;
};

// Urutan: proyek terbaru lebih dulu.
export const projects: Project[] = [
  {
    id: "tobaulaon",
    title: "TobaUlaon — Batak Toba Cultural Product & Service Website",
    categories: ["UI/UX Design", "Software Testing"],
    period: "Sep – Dec 2026",
    stack: ["Web", "UI Design", "System Testing"],
    kpis: [
      { value: "Web", label: "Platform", desc: "Product & service website" },
      { value: "UI Design", label: "Design", desc: "Discover & order flow" },
      { value: "Testing", label: "Quality", desc: "System functionality" },
      { value: "Iteration", label: "Improvement", desc: "From tests & user feedback" },
    ],
    overview:
      "A website for discovering and ordering traditional Batak Toba products and services.",
    contributions: [
      "Designed the website user interface for discovering and ordering Batak Toba traditional products and services.",
      "Conducted system testing to evaluate website functionality and identify issues.",
      "Improved website features and interface based on testing results and user feedback.",
    ],
    skills: ["User Interface Design", "System Testing", "Functional Testing", "Iterative Design", "User Feedback"],
  },
  {
    id: "pardede-catering",
    title: "Pardede Catering Ordering Application — Web & Mobile",
    categories: ["UI/UX Design", "Software Testing"],
    period: "Jan – Jun 2026",
    stack: ["Web", "Mobile", "Katalon Studio"],
    kpis: [
      { value: "Web + Mobile", label: "Platform", desc: "Catering ordering" },
      { value: "User Flows", label: "Analysis", desc: "Ordering process" },
      { value: "UI Design", label: "Design", desc: "Web & mobile screens" },
      { value: "Katalon", label: "Testing", desc: "Test scenarios" },
    ],
    overview: "A web and mobile application for ordering catering, from browsing the menu to placing an order.",
    contributions: [
      "Designed application workflows and user flows to define the ordering process and system interactions.",
      "Designed user interfaces for a web and mobile-based catering ordering application.",
      "Created and executed test scenarios using Katalon Studio to evaluate website functionality and identify potential issues.",
    ],
    skills: ["Workflow Design", "User Flow Design", "User Interface Design", "Test Scenario Design", "Katalon Studio"],
  },
  {
    id: "warehouse-oop",
    title: "Warehouse Inventory Management Application",
    categories: ["System Analysis"],
    period: "Nov – Dec 2025",
    stack: ["OOP", "Class Design"],
    kpis: [
      { value: "OOP Course", label: "Context", desc: "Course project" },
      { value: "Requirements", label: "Analysis", desc: "Key inventory features" },
      { value: "Classes", label: "Structure", desc: "Attributes & methods" },
      { value: "Relations", label: "Modelling", desc: "Object relationships" },
    ],
    overview: "An application for managing warehouse inventory, designed around object-oriented principles.",
    contributions: [
      "Analyzed system requirements and identified key features for warehouse inventory management.",
      "Designed the application structure by defining classes, attributes, methods, and object relationships using OOP principles.",
    ],
    skills: ["Requirement Analysis", "Object-Oriented Design", "Class Modelling", "Feature Structure Design"],
  },
  {
    id: "readify",
    title: "Readify — Digital Reading Mobile Application",
    categories: ["UI/UX Design", "System Analysis"],
    period: "Nov – Dec 2025",
    stack: ["Mobile", "Database Design", "UI Design"],
    kpis: [
      { value: "Mobile", label: "Platform", desc: "Digital reading app" },
      { value: "System Flow", label: "Concept", desc: "Main feature structure" },
      { value: "ERD", label: "Database", desc: "Entities & relationships" },
      { value: "UI Design", label: "Design", desc: "Reading experience" },
    ],
    overview: "A mobile application for digital reading, designed from concept and system flow to the final screens.",
    contributions: [
      "Developed the application concept, system flow, and structure of its main features.",
      "Structured the database by identifying data entities, designing tables, and establishing their relationships.",
      "Designed application screens and visual layouts to support a clear and user-friendly reading experience.",
    ],
    skills: ["System Flow Design", "Database Design", "Feature Structure Design", "User Interface Design"],
  },
  {
    id: "rumah-kreatif-toba",
    title: "Rumah Kreatif Toba Information System — UI/UX Design",
    categories: ["UI/UX Design"],
    period: "Sep – Dec 2025",
    stack: ["Web", "Wireframes", "Prototype"],
    kpis: [
      { value: "Web", label: "Platform", desc: "Information system" },
      { value: "UI Concept", label: "Design", desc: "Layout & feature structure" },
      { value: "Wireframes", label: "Low-fidelity", desc: "Page structure" },
      { value: "Prototype", label: "Interaction", desc: "User flows" },
    ],
    overview: "The UI/UX design of an information system website for Rumah Kreatif Toba.",
    contributions: [
      "Designed the website UI concept and organized its layout and feature structure.",
      "Created wireframes and prototypes to illustrate user flows and website interactions.",
    ],
    skills: ["User Interface Design", "Wireframing", "Prototyping", "User Flow Design"],
  },
  {
    id: "d3-it-website",
    title: "D3 Information Technology Study Program Website",
    categories: ["System Analysis", "UI/UX Design"],
    period: "Jan – Jun 2025",
    stack: ["Web", "CRUD", "Database Design"],
    kpis: [
      { value: "Web", label: "Platform", desc: "Study program website" },
      { value: "Workflows", label: "Analysis", desc: "Structure & functionality" },
      { value: "CRUD", label: "Database", desc: "Manage website content" },
      { value: "UI Design", label: "Design", desc: "Clear, organized layout" },
    ],
    overview: "A website that presents information about the D3 Information Technology study program at IT Del.",
    contributions: [
      "Analyzed system requirements and designed workflows to define the website structure and functionality.",
      "Designed database tables and implemented CRUD (Create, Read, Update, Delete) functionality to manage website information.",
      "Designed the user interface to present study program information in a clear and organized layout.",
    ],
    skills: ["Requirement Analysis", "Workflow Design", "Database Design", "CRUD", "User Interface Design"],
  },
];

export type Experience = {
  title: string;
  org: string;
  role?: string;
  location?: string;
  year: string;
  category: string;
  highlights: string[];
  tags: string[];
  media: Media[];
};

// Urutan: terbaru lebih dulu. Tambahkan foto ke `media` agar tombol dokumentasi muncul.
export const experiences: Experience[] = [
  {
    title: "Participant — UX Design Competition",
    org: "IT Creative Competition 2026",
    year: "Nov 2026",
    category: "Competition",
    highlights: [
      "Developed the initial user flow and created low-fidelity wireframes to outline the application structure and user interactions.",
      "Contributed to designing the user interface (UI) to create a clear and user-friendly application experience.",
    ],
    tags: ["User Flow", "Wireframing", "UI Design"],
    media: [],
  },
  {
    title: "Documentation Division",
    org: "HIMATIF",
    role: "Member",
    location: "Institut Teknologi Del",
    year: "Dec 2025 – Present",
    category: "Organization",
    highlights: [
      "Documented organizational activities through photography and videography, managed archives, and collaborated with team members to support event documentation needs.",
    ],
    tags: ["Photography", "Videography", "Archiving", "Teamwork"],
    media: [],
  },
  {
    title: "Design Committee",
    org: "KPU HIMATIF",
    role: "Member",
    location: "Institut Teknologi Del",
    year: "Oct – Dec 2025",
    category: "Committee",
    highlights: [
      "Designed posters and digital publication materials for HIMATIF student elections, ensuring clear and consistent visual communication of election information and activities.",
    ],
    tags: ["Poster Design", "Digital Publication", "Visual Communication"],
    media: [],
  },
];

export const contacts = [
  {
    type: "LinkedIn",
    handle: "threenines-lubis",
    desc: "Connect professionally — projects, collaborations, internship inquiries, or just to say hello.",
    cta: "View Profile",
    href: profile.socials.linkedin,
    icon: "link",
  },
  {
    type: "GitHub",
    handle: "Threenines39",
    desc: "Repositories and code from my academic and personal projects.",
    cta: "View GitHub",
    href: profile.socials.github,
    icon: "code",
  },
  {
    type: "Instagram",
    handle: "@threenines39",
    desc: "A more personal window — day-to-day life, learning, and the things I find worth sharing.",
    cta: "Follow",
    href: profile.socials.instagram,
    icon: "at",
  },
  {
    type: "Email",
    handle: "threenineslaurenzlubis",
    desc: "For internship discussions, project collaborations, or anything that needs more than a DM.",
    cta: "Send Email",
    href: `mailto:${profile.email}`,
    icon: "mail",
  },
];

export const builtWith = ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion", "React Bits", "Vercel"];
