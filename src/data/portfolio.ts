/**
 * DATA TERPUSAT PORTFOLIO
 * ------------------------------------------------------------------
 * Semua isi website diambil dari file ini. Saat data aslimu sudah siap,
 * cukup ganti nilai di bawah — komponen tidak perlu disentuh.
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
  initials: "INES", // teks tombol kanan navbar & tali lanyard
  role: "Product Owner ",
  university: "Intitute of Technology Del",
  universityShort: "IT Del",
  location: "Laguboti, Indonesia",
  email: "threenineslaurenzlubis@gmail.com",
  cvUrl: "/cv-placeholder.pdf",
  photo: undefined as string | undefined, // foto Intro (landscape)
  cardPhoto: undefined as string | undefined, // foto di ID card 3D (portrait)
  cardLabel: "PRODUCT OWNER",
  available: true,
  availabilityText: "Open to Product Owner & product roles",
  intro:
    "Product Owner who turns user needs and business goals into a clear, prioritized backlog — aligning stakeholders and development teams to ship products that deliver real value.",
  rolePills: ["Product Owner", "Agile & Scrum", "Stakeholder Management"],
  heroRoles: ["Product Owner", "Backlog Strategist", "Agile Practitioner", "User Advocate"],
  tagline: "Turning user needs into products that matter.",
  socials: {
    linkedin: "https://www.linkedin.com/in/threenines-lubis-83297036a/",
    instagram: "https://www.instagram.com/threenines39?cnvx=dzgycDVhdXNiYzlr",
    github: "https://github.com/your-handle",
  },
};

export const navLinks = [
  { label: "About", href: "#about", icon: "user" },
  { label: "3D Tour", href: "#tour", icon: "box", badge: "3D" },
  { label: "Skills", href: "#skills", icon: "sparkles" },
  { label: "Projects", href: "#projects", icon: "folder" },
  { label: "Experience", href: "#experience", icon: "briefcase" },
  { label: "Contact", href: "#contact", icon: "mail" },
] as const;

export const heroWidgets = [
  { label: "Backlog Prioritization", eyebrow: "Product", icon: "database", pos: "left-[3%] top-[44%]", delay: 0 },
  { label: "Scrum & Kanban", eyebrow: "", icon: "", pos: "left-[5%] top-[66%]", delay: 0.6, pill: true },
  { label: "User Stories & PRD", eyebrow: "Discovery", icon: "brain", pos: "left-[4%] top-[76%]", delay: 1.2 },
  { label: "Product Metrics", eyebrow: "Analytics", icon: "chart", pos: "right-[5%] top-[18%]", delay: 0.3 },
  { label: "Sprint Goal: 100%", eyebrow: "", icon: "", pos: "right-[11%] top-[31%]", delay: 0.9, pill: true },
  { label: "Roadmapping", eyebrow: "", icon: "", pos: "right-[4%] top-[42%]", delay: 1.5, pill: true },
  { label: "Stakeholder Alignment", eyebrow: "Collaboration", icon: "users", pos: "right-[5%] top-[72%]", delay: 0.45 },
];

export const marqueeTopics = [
  "Product Ownership",
  "Agile & Scrum",
  "User Research",
  "Backlog Management",
  "Product Roadmap",
  "Stakeholder Management",
  "Data-Informed Decisions",
];

export const bentoStats = [
  { value: "3,15", label: "Current GPA", sub: "Intitut Teknologi Del", icon: "graduation" },
  { value: "Product Owner", label: "", sub: "Agile product team", icon: "briefcase" },
  { value: "Scrum", label: "", sub: "Sprint planning · Review · Retro", icon: "award" },
  { value: "5", suffix: "+", label: "Products & Features", sub: "Web · Mobile · Internal tools", icon: "folder" },
  { value: "UI/UX Design", label: "Design Skill", sub: "Figma · Wireframing · Prototyping", icon: "brain" },
  { value: "Software Testing", label: "Technical Skill", sub: "Manual · Functional Testing", icon: "message" },
  { value: "2", suffix: "+", label: "Certifications", sub: "AWS, ORACLE", icon: "users" },
];

export const bio = [
  {
    title: "Who I Am",
    text: "I'm Threenines Laurenz Lubis, a Product Owner who sits between users, business and engineering. I translate goals into a clear product vision and a backlog the team can confidently deliver.",
  },
  {
    title: "What Motivates Me",
    text: "Seeing a real problem solved for real users. I enjoy digging into why people struggle, then turning those insights into prioritized features that move the metrics that matter.",
  },
  {
    title: "What I Enjoy Building",
    text: "Products shaped through tight feedback loops: well-written user stories, measurable acceptance criteria, sprint goals the team believes in, and releases that are validated with users.",
  },
  {
    title: "Where I'm Heading",
    text: "Growing as a Product Owner and, in time, a Product Manager — owning outcomes end-to-end, from discovery and roadmap to launch and iteration.",
  },
];

export const milestones = [
  { title: "AWS Certified Cloud Practitioner", year: "'2026 - 2029", desc: "Certified in Cloud Computing.", image: undefined as string | undefined },
  { title: "Oracle AI Database Certified Foundations Associate", year: "'23", desc: "Accepted into the English-taught international programme.", image: undefined as string | undefined },
  { title: "Nusantara Creative Competition Finalist", year: "2026", desc: "Selected to promote AI literacy across campuses.", image: undefined as string | undefined },
  { title: "Bandung Essay Competition Finalist", year: "2026", desc: "Awarded runner-up in a data science ambassador pageant.", image: undefined as string | undefined },
  { title: "GPA -", year: "'25", desc: "Consistent academic performance.", image: undefined as string | undefined },
];

/** Logo diambil dari simpleicons CDN berdasarkan `slug`. Kosongkan slug untuk ikon huruf. */
export const skillsRowA = [
  { name: "VS Code", slug: "" },
  { name: "GitHub", slug: "figma" },
  { name: "Figma", slug: "apacheairflow" },
  { name: "Katalon Studio", slug: "docker" },
  { name: "Trello", slug: "trello" },
  { name: "PostgreSQL", slug: "postgresql" },
  { name: "Laravel", slug: "laravel" },
    { name: "Flutter", slug: "flutter" },


];
export const skillsRowB = [
  { name: "MS Excel", slug: "" },
  { name: "Google Sheets", slug: "googlesheets" },
  { name: "MS Word", slug: "" },
  { name: "Google Docs", slug: "googledocs" },
  { name: "MS Office", slug: "" },
  { name: "Google Drive", slug: "googledrive" },
];

export type Project = {
  id: string;
  title: string;
  category: "NLP" | "Computer Vision" | "Machine Learning" | "Data Mining" | "Data Warehouse";
  year: string;
  stack: string[];
  thumbnail?: string;
  kpis: { value: string; label: string; desc: string }[];
  overview: string;
  recruiter: string;
  workflow: { title: string; desc: string }[];
  skills: string[];
  github: string;
};

const workflowTemplate = [
  { title: "Data Collection & EDA", desc: "Gather raw data and explore distributions, gaps and anomalies." },
  { title: "Preprocessing", desc: "Clean, normalise and transform data into model-ready features." },
  { title: "Modelling", desc: "Train and compare baseline and advanced models." },
  { title: "Optimization", desc: "Tune hyperparameters and validate on held-out data." },
  { title: "Visualization", desc: "Build interactive charts and dashboards for stakeholders." },
  { title: "Insight Synthesis", desc: "Translate results into clear, actionable recommendations." },
];

export const projects: Project[] = [
  {
    id: "sentiment",
    title: "Sentiment & Topic Analysis of a Public Programme",
    category: "NLP",
    year: "2025",
    stack: ["Python", "IndoBERT", "LDA"],
    kpis: [
      { value: "7,000+", label: "Social Posts", desc: "Multi-platform dataset" },
      { value: "IndoBERT", label: "Classifier", desc: "Fine-tuned transformer" },
      { value: "LDA", label: "Topic Model", desc: "Coherence-optimised" },
      { value: "3", label: "Platforms", desc: "Cross-platform comparison" },
    ],
    overview:
      "An end-to-end NLP study analysing what citizens actually say online about a national programme, combining sentiment classification with topic modelling across platforms.",
    recruiter:
      "Scale (7,000+ posts), a genuinely relevant policy question, two distinct NLP methodologies combined, and cross-platform comparative analysis — the kind of real-world unstructured data work that is a daily reality in industry NLP roles.",
    workflow: workflowTemplate,
    skills: ["NLP", "Text Preprocessing", "Sentiment Analysis", "Topic Modelling", "Python", "IndoBERT", "LDA", "pyLDAvis", "Pandas", "Data Visualization"],
    github: "https://github.com/your-handle/sentiment-analysis",
  },
  {
    id: "churn",
    title: "Interpretable Customer Churn Prediction",
    category: "Machine Learning",
    year: "2025",
    stack: ["Python", "XGBoost", "SHAP"],
    kpis: [
      { value: "0.91", label: "ROC-AUC", desc: "Validation score" },
      { value: "SHAP", label: "Explainability", desc: "Feature attribution" },
      { value: "XGBoost", label: "Primary Model", desc: "Gradient boosting" },
      { value: "Top-5", label: "Churn Drivers", desc: "Business insights" },
    ],
    overview: "A churn model built for interpretability first, so the business team can act on why customers leave — not only who.",
    recruiter: "Shows the full ML lifecycle plus the communication layer that turns a model into a decision tool.",
    workflow: workflowTemplate,
    skills: ["Machine Learning", "Feature Engineering", "XGBoost", "SHAP", "Scikit-learn", "Python"],
    github: "https://github.com/your-handle/churn-prediction",
  },
  {
    id: "audio-cnn",
    title: "Low-Resource Audio Classification with CNN",
    category: "Computer Vision",
    year: "2024",
    stack: ["TensorFlow", "Librosa", "CNN"],
    kpis: [
      { value: "Mel-Spec", label: "Input Format", desc: "Audio → image" },
      { value: "CNN", label: "Architecture", desc: "Custom lightweight" },
      { value: "Augment", label: "Strategy", desc: "Low-resource data" },
      { value: "TF", label: "Framework", desc: "TensorFlow / Keras" },
    ],
    overview: "Classifying audio by converting it into mel-spectrograms and training a lightweight CNN under limited data constraints.",
    recruiter: "Demonstrates creative problem framing and deep learning under realistic data scarcity.",
    workflow: workflowTemplate,
    skills: ["Deep Learning", "CNN", "TensorFlow", "Data Augmentation", "Signal Processing"],
    github: "https://github.com/your-handle/audio-cnn",
  },
  {
    id: "graph",
    title: "Network Graph Analysis",
    category: "Data Mining",
    year: "2024",
    stack: ["NetworkX", "Python", "Gephi"],
    kpis: [
      { value: "PCA + MLR", label: "Data Pipeline", desc: "Dimensionality + regression" },
      { value: "NetworkX", label: "Network Library", desc: "Graph construction" },
      { value: "Communities", label: "Key Insights", desc: "Louvain detection" },
      { value: "Spatio-Temporal", label: "Analysis Mode", desc: "Region × time" },
    ],
    overview: "Mining relationships between regions as a graph to reveal clusters and spatio-temporal patterns.",
    recruiter: "Combines statistics, graph theory and geospatial thinking in one coherent analysis.",
    workflow: workflowTemplate,
    skills: ["Graph Analysis", "NetworkX", "PCA", "Regression", "Community Detection"],
    github: "https://github.com/your-handle/graph-analysis",
  },
  {
    id: "warehouse",
    title: "Energy-Economy Nexus Data Warehouse",
    category: "Data Warehouse",
    year: "2024",
    stack: ["SQL", "Python", "Star Schema"],
    kpis: [
      { value: "Global", label: "Data Scope", desc: "Multi-country sources" },
      { value: "2022–2024", label: "Target Era", desc: "Time window" },
      { value: "SQL + Python", label: "Primary Stack", desc: "ETL & modelling" },
      { value: "Co-Movement", label: "Analysis Focus", desc: "Energy vs economy" },
    ],
    overview: "A star-schema data warehouse integrating energy and economic indicators for OLAP-style analysis.",
    recruiter: "Shows data modelling, ETL discipline and analytical SQL — core data engineering fundamentals.",
    workflow: workflowTemplate,
    skills: ["Data Warehouse", "ETL", "SQL", "Star Schema", "Python", "OLAP"],
    github: "https://github.com/your-handle/data-warehouse",
  },
];

export const projectCategories = ["All", "NLP", "Computer Vision", "Machine Learning", "Data Mining", "Data Warehouse"] as const;

export type Experience = {
  title: string;
  org: string;
  location: string;
  year: string;
  category: string;
  highlights: string[];
  tags: string[];
  media: Media[];
};

const sampleMedia = (n: number, withVideo = false): Media[] =>
  Array.from({ length: n }, (_, i) => ({
    type: withVideo && i === 0 ? "video" : "image",
    caption: `Documentation ${i + 1}`,
  }));

export const experiences: Experience[] = [
  {
    title: "Community Ambassador",
    org: "Tech Company Program",
    location: "Your City, Indonesia",
    year: "2025",
    category: "Ambassador",
    highlights: [
      "Promoted AI literacy to hundreds of students through workshops.",
      "Hosted hands-on sessions on generative AI tools.",
      "Collaborated with campus communities for outreach events.",
    ],
    tags: ["Public Speaking", "AI Literacy", "Community"],
    media: sampleMedia(3, true),
  },
  {
    title: "1st Runner Up Data Science Ambassador 2025",
    org: "Student Association",
    location: "Your City, Indonesia",
    year: "2025",
    category: "Achievement",
    highlights: ["Selected among finalists through interviews and presentations.", "Represented the study programme at faculty events."],
    tags: ["Leadership", "Communication"],
    media: sampleMedia(2),
  },
  {
    title: "Speaker — Student Orientation",
    org: "Student Executive Board",
    location: "Your City, Indonesia",
    year: "2025",
    category: "Speaker",
    highlights: ["Delivered a session on academic success to new students."],
    tags: ["Public Speaking", "Mentoring"],
    media: sampleMedia(2),
  },
  {
    title: "Moderator Group Sharing 2025",
    org: "Student Association",
    location: "Your City, Indonesia",
    year: "2025",
    category: "Leadership",
    highlights: ["Moderated discussion sessions with invited speakers."],
    tags: ["Moderation", "Leadership"],
    media: sampleMedia(1),
  },
  {
    title: "Master of Ceremony (MC) Short Movie 2025",
    org: "Student Association",
    location: "Your City, Indonesia",
    year: "2025",
    category: "Leadership",
    highlights: ["Hosted the screening and awarding night of a short movie festival."],
    tags: ["MC", "Event"],
    media: sampleMedia(2),
  },
  {
    title: "MC & Talent Promotion 2025",
    org: "Student Association",
    location: "Your City, Indonesia",
    year: "2025",
    category: "Leadership & Creative",
    highlights: ["Hosted the main event and featured in promotional content.", "Coordinated with the creative team on campaign visuals."],
    tags: ["MC", "Content Creation", "Creative"],
    media: sampleMedia(2),
  },
  {
    title: "Event Coordinator Staff",
    org: "Faculty Event Committee",
    location: "Your City, Indonesia",
    year: "2024",
    category: "Organization",
    highlights: ["Coordinated rundown and logistics for a faculty-wide event."],
    tags: ["Event Management", "Teamwork"],
    media: sampleMedia(2),
  },
  {
    title: "Data Science & Technical Certifications",
    org: "Various Providers",
    location: "Online",
    year: "2024",
    category: "Certification",
    highlights: ["Completed certifications in data analytics, machine learning and cloud computing."],
    tags: ["Certification", "Self-learning"],
    media: sampleMedia(3),
  },
];

export const contacts = [
  {
    type: "LinkedIn",
    handle: "your-linkedin",
    desc: "Connect professionally — projects, collaborations, internship inquiries, or just to say hello.",
    cta: "View Profile",
    href: profile.socials.linkedin,
    icon: "link",
  },
  {
    type: "Instagram",
    handle: "@your-handle",
    desc: "A more personal window — day-to-day life, learning, and the things I find worth sharing.",
    cta: "Follow",
    href: profile.socials.instagram,
    icon: "at",
  },
  {
    type: "Email",
    handle: "your.email",
    desc: "For research proposals, internship discussions, detailed enquiries, or anything that needs more than a DM.",
    cta: "Send Email",
    href: `mailto:${profile.email}`,
    icon: "mail",
  },
];

export const builtWith = ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion", "React Bits", "Vercel"];
