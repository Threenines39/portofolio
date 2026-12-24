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
  navCta: "Contact", // teks tombol kanan navbar
  role: "UI/UX Designer",
  university: "Institut Teknologi Del",
  universityShort: "IT Del",
  location: "Laguboti, Indonesia",
  email: "threenineslaurenzlubis@gmail.com",
  cvUrl: "/Threenines-Laurenz-Lubis-CV.pdf",
  cardPhoto: undefined as string | undefined, // foto di ID card 3D (portrait)
  cardLabel: "UI/UX DESIGNER",
  available: true,
  availabilityText: "Open to UI/UX design internships",
  intro:
    "I’m an Information Technology student who designs web and mobile interfaces. I turn requirements into clear user flows, wireframes and prototypes, then test them to make sure they work.",
  rolePills: ["User Flow Design", "Wireframing & Prototyping", "Interface Design"],
  tagline: "Clear flows and interfaces, designed and then tested.",
  socials: {
    linkedin: "https://www.linkedin.com/in/threenines-lubis-83297036a/",
    instagram: "https://www.instagram.com/threenines39?cnvx=dzgycDVhdXNiYzlr",
    github: "https://github.com/Threenines39",
  },
};

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Highlights", href: "#tour" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
] as const;

export const gpa = "3.15";

export const bio = [
  {
    title: "Who I Am",
    text: "I'm Threenines Laurenz Lubis, a UI/UX designer and Diploma 3 Information Technology student at Institut Teknologi Del, expected to graduate in September 2027.",
  },
  {
    title: "What I Do",
    text: "I design how a product feels to use: mapping user flows, sketching low-fidelity wireframes, and turning them into prototypes and interfaces in Figma for web and mobile.",
  },
  {
    title: "How I Work",
    text: "I start from requirements and the system behind a screen, so my designs can actually be built. Then I check them: on recent projects I wrote and ran test scenarios in Katalon Studio and improved the interface based on the results and user feedback.",
  },
  {
    title: "Where I'm Heading",
    text: "Growing as a UI/UX designer on a real product team, starting with an internship where I can design, test and learn from real users.",
  },
];

/** `icon` = posisi ilustrasi di /milestone-illustrations.webp:
 * 0 awan, 1 database, 2 piala, 3 buku & pena, 4 toga, 5 medali. */
export const milestones = [
  {
    title: "Diploma 3 Information Technology",
    year: "2024 – 2027",
    desc: "Institut Teknologi Del · expected September 2027.",
    icon: 4,
    image: undefined as string | undefined,
  },
  {
    title: "Oracle AI Database Certified Foundations Associate",
    year: "2026",
    issuer: "Oracle",
    desc: "Oracle University · valid Sep 2026 – Sep 2028.",
    icon: 1,
    image: undefined as string | undefined,
  },
  {
    title: "AWS Certified Cloud Practitioner",
    year: "2026",
    issuer: "AWS",
    desc: "Amazon Web Services · valid Nov 2026 – Nov 2029.",
    icon: 0,
    image: undefined as string | undefined,
  },
  {
    title: "UX Design Competition at IT Creative Competition",
    year: "2026",
    desc: "Participant · built the initial user flow, low-fidelity wireframes and UI.",
    icon: 3,
    image: undefined as string | undefined,
  },
];

/** SVG Simple Icons disimpan di /public/logos. Gunakan abbr untuk logo teks. */
type Skill = { name: string } & ({ slug: string } | { abbr: string });

export const tools: Skill[] = [
  { name: "Figma", slug: "figma" },
  { name: "Canva", abbr: "Ca" },
  { name: "Adobe Photoshop", abbr: "Ps" },
  { name: "Katalon Studio", abbr: "K" },
  { name: "ClickUp", slug: "clickup" },
  { name: "Git", slug: "git" },
  { name: "GitHub", slug: "github" },
  { name: "VS Code", abbr: "VS" },
  { name: "PHP", slug: "php" },
  { name: "Laravel", slug: "laravel" },
  { name: "Python", slug: "python" },
  { name: "JavaScript", slug: "javascript" },
  { name: "Flutter", slug: "flutter" },
  { name: "HTML", slug: "html5" },
  { name: "CSS", slug: "css" },
];

/** Kelompok keahlian persis seperti bagian "Technical Skills" di CV. */
export const skillGroups = [
  { title: "UI/UX Design", items: ["User Interface Design", "Wireframing", "Prototyping", "User Flow Design"] },
  { title: "System Analysis", items: ["Requirement Analysis", "System Flow Design", "Feature Structure Design", "System Documentation"] },
  { title: "Software Testing", items: ["Manual Testing", "Functional Testing", "Test Scenario Design"] },
  { title: "Database", items: ["MySQL", "PostgreSQL", "Database Design"] },
  { title: "Additional Skills", items: ["Agile Development", "Problem Solving", "Team Collaboration", "Communication"] },
  { title: "Languages", items: ["Indonesian", "English"] },
];

export const projectCategories = ["All", "UI/UX Design", "System Analysis", "Software Testing"] as const;
export type ProjectCategory = Exclude<(typeof projectCategories)[number], "All">;

export type CaseStudy = {
  problem: string;
  process: string[];
  decisions: { title: string; before?: string; after?: string; note: string }[];
  outcome: string;
};

export type Project = {
  id: string;
  title: string;
  categories: ProjectCategory[];
  period: string;
  role?: string;
  team?: string;
  duration?: string;
  tools?: string[];
  caseStudy?: CaseStudy;
  /** Ringkasan tahapan dari kontribusi asli, hanya bila screenshot belum ada. */
  stages?: [string, string, string];
  /** Screenshot/mockup di /public/projects. Dipakai sebagai thumbnail & pratinjau besar. */
  preview?: { src: string; caption: string; width: number; height: number };
  overview: string;
  contributions: string[];
  skills: string[];
  github?: string;
};

// TODO(Ines): lengkapi caseStudy TobaUlaon, Pardede, dan Readify dengan masalah,
// proses, keputusan sebelum/sesudah, dan hasil uji yang sudah dikonfirmasi.
// Tambahkan preview asli Pardede dan Rumah Kreatif Toba saat tersedia.
export const projects: Project[] = [
  {
    id: "tobaulaon",
    title: "TobaUlaon: Batak Toba Cultural Product & Service Website",
    categories: ["UI/UX Design", "Software Testing"],
    period: "Sep – Dec 2026",
    role: "UI design & system testing",
    preview: {
      src: "/projects/tobaulaon.webp",
      caption: "TobaUlaon homepage with ready-made and custom packages for Batak Toba ceremonies, confirmed via WhatsApp.",
      width: 1572,
      height: 733,
    },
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
    title: "Pardede Catering Ordering Application (Web & Mobile)",
    categories: ["UI/UX Design", "Software Testing"],
    period: "Jan – Jun 2026",
    role: "UI/UX design & testing",
    tools: ["Katalon Studio"],
    stages: ["User flows", "Web & mobile UI", "Testing"],
    overview: "A web and mobile application for ordering catering, from browsing the menu to placing an order.",
    contributions: [
      "Designed application workflows and user flows to define the ordering process and system interactions.",
      "Designed user interfaces for a web and mobile-based catering ordering application.",
      "Created and executed test scenarios using Katalon Studio to evaluate website functionality and identify potential issues.",
    ],
    skills: ["Workflow Design", "User Flow Design", "User Interface Design", "Test Scenario Design", "Katalon Studio"],
  },
  {
    id: "readify",
    title: "Readify: Digital Reading Mobile Application",
    categories: ["UI/UX Design", "System Analysis"],
    period: "Nov – Dec 2025",
    role: "UI & database design",
    preview: {
      src: "/projects/readify.webp",
      caption: "Readify mobile UI: login, register, home, categories, writing a new story, rating, reading and profile screens.",
      width: 1465,
      height: 1074,
    },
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
    title: "Rumah Kreatif Toba Information System (UI/UX Design)",
    categories: ["UI/UX Design"],
    period: "Sep – Dec 2025",
    role: "UI/UX design",
    stages: ["Site structure", "Wireframes", "Prototype"],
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
    role: "UI design & system analysis",
    preview: {
      src: "/projects/d3-it-website.webp",
      caption: "Homepage of the D3 Information Technology study program website.",
      width: 1260,
      height: 590,
    },
    overview: "A website that presents information about the D3 Information Technology study program at IT Del.",
    contributions: [
      "Analyzed system requirements and designed workflows to define the website structure and functionality.",
      "Designed database tables and implemented CRUD (Create, Read, Update, Delete) functionality to manage website information.",
      "Designed the user interface to present study program information in a clear and organized layout.",
    ],
    skills: ["Requirement Analysis", "Workflow Design", "Database Design", "CRUD", "User Interface Design"],
  },
  {
    id: "warehouse-oop",
    title: "Warehouse Inventory Management Application",
    categories: ["System Analysis"],
    period: "Nov – Dec 2025",
    overview: "An application for managing warehouse inventory, designed around object-oriented principles.",
    contributions: [
      "Analyzed system requirements and identified key features for warehouse inventory management.",
      "Designed the application structure by defining classes, attributes, methods, and object relationships using OOP principles.",
    ],
    skills: ["Requirement Analysis", "Object-Oriented Design", "Class Modelling", "Feature Structure Design"],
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
    title: "Participant, UX Design Competition",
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
  { type: "LinkedIn", handle: "threenines-lubis", href: profile.socials.linkedin },
  { type: "GitHub", handle: "Threenines39", href: profile.socials.github },
  { type: "Instagram", handle: "@threenines39", href: profile.socials.instagram },
] as const;
