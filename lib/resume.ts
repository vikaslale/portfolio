// Single source of truth for all portfolio content.
// Edit this file to update the site — the page renders everything from here.

export type Experience = {
  role: string;
  company: string;
  client: string;
  /** One plain-English line an HR reader can understand at a glance */
  summary: string;
  period?: string;
  location?: string;
  highlights: string[];
};

export type Project = {
  name: string;
  subtitle: string;
  technologies: string[];
  highlights: string[];
};

export type SkillGroup = {
  category: string;
  /** Plain-English meaning of the category for non-technical readers */
  description: string;
  items: string[];
};

export const profile = {
  name: "Vikas Lale",
  title: "Angular & Node.js Developer",
  subtitle: "Software Developer",
  /** Feb 2022 - present. Shown as "4.5+ years". */
  yearsOfExperience: "4.5+",
  location: "Mumbai, India",
  email: "vikaslalevpl@gmail.com",
  phone: "7738768926",
  phoneDisplay: "+91 77387 68926",
  linkedin: "https://www.linkedin.com/in/vikas-lale",
  linkedinLabel: "linkedin.com/in/vikas-lale",
  tagline:
    "I build complete web applications — the screens users see (Angular) and the servers, APIs and databases behind them (Node.js, NestJS, PostgreSQL). 4.5+ years of experience in finance, taxation, and FMCG projects, based in Mumbai.",
  currentCompany: "Atriina Technology Pvt. Ltd.",
  currentProject: "1Finance",
  currentRole: "Currently leading the Taxation frontend at 1Finance",
  // Put your PDF resume in /public with this name to show a "Download resume" button
  resumeFile: "Vikas-Lale-Resume.pdf",
};

/** Quick facts shown at the top for recruiters / HR */
export const atAGlance = [
  { label: "Role", value: "Angular & Node.js Developer (Full-stack)" },
  { label: "Current position", value: "Frontend Lead – Taxation (1Finance)" },
  { label: "Total experience", value: "4.5+ years (since Feb 2022)" },
  { label: "Location", value: "Mumbai, India" },
  { label: "Current company", value: "Atriina Technology Pvt. Ltd." },
  { label: "Current project", value: "1Finance (FinTech & Taxation)" },
  { label: "Industries", value: "Finance, Taxation, FMCG, International (Dubai)" },
  { label: "Education", value: "B.Sc. Information Technology (2021)" },
  { label: "Awards", value: "4 company awards (2024 – 2026)" },
];

/** Main strengths written in simple language */
export const strengths = [
  {
    title: "Frontend development",
    text: "Build fast, user-friendly web screens, dashboards and multi-step forms using Angular.",
  },
  {
    title: "Backend development",
    text: "Build secure APIs and microservices using Node.js and NestJS that power the application.",
  },
  {
    title: "Payments & integrations",
    text: "Connected PhonePe payments, WhatsApp, SMS and Email services into live products.",
  },
  {
    title: "Performance improvement",
    text: "Made applications faster using Redis caching, pagination and code optimisation.",
  },
  {
    title: "End-to-end delivery",
    text: "Handle a feature from requirement to development, testing and production support.",
  },
  {
    title: "Team leadership",
    text: "Currently lead the Taxation frontend at 1Finance — planning tasks, reviewing code and guiding developers. Recognised with 4 company awards.",
  },
];

export const summary: string[] = [
  "Angular & Node.js Developer with 4.5+ years of experience building scalable financial and enterprise web applications using Angular (v8 to v19), TypeScript, Node.js, NestJS, PostgreSQL, Redis and MongoDB. Currently leading the Taxation frontend at 1Finance.",
  "Builds both frontend and backend: Angular dashboards and multi-step Reactive Forms, plus RESTful APIs and microservices that handle INR 12,000+ crore in advisory assets. Reduced load times by 70% using Redis caching and pagination.",
  "Delivered payment gateway (PhonePe), WhatsApp/SMS/Email and cloud storage (Huawei OBS, AWS S3) integrations for finance, taxation, FMCG and Dubai-based client projects, working in Agile/Scrum teams from requirement to production.",
];

export const highlights = [
  { value: "4.5+", label: "Years experience" },
  { value: "₹12K Cr+", label: "Advisory assets handled" },
  { value: "70%", label: "Faster load times" },
  { value: "8 → 19", label: "Angular versions upgraded" },
];

export const skills: SkillGroup[] = [
  {
    category: "Frontend",
    description: "The part of a website users see and click",
    items: ["Angular (v8 - v19)", "TypeScript", "JavaScript", "RxJS", "Angular Reactive Forms", "HTML5", "CSS3"],
  },
  {
    category: "Backend",
    description: "Servers and APIs that process data behind the scenes",
    items: ["Node.js", "NestJS", "REST APIs", "Microservices", "Webhooks"],
  },
  {
    category: "Databases",
    description: "Storing and fetching application data",
    items: ["PostgreSQL", "MongoDB", "Redis"],
  },
  {
    category: "Cloud & Storage",
    description: "Hosting applications and storing files online",
    items: ["AWS S3", "Huawei Cloud Server", "Huawei OBS"],
  },
  {
    category: "Integrations",
    description: "Connecting the app to payment and messaging services",
    items: ["PhonePe Payment Gateway", "WhatsApp, SMS & Email APIs", "Third-party APIs"],
  },
  {
    category: "Tools",
    description: "Daily tools for code, testing and design",
    items: ["Git", "GitHub", "Postman", "Swagger", "Figma"],
  },
  {
    category: "Practices",
    description: "How I work and deliver quality software",
    items: [
      "Performance Optimization",
      "Caching",
      "Server-Side & Client-Side Pagination",
      "Code Reviews",
      "Agile / Scrum",
    ],
  },
];

export const experience: Experience[] = [
  {
    role: "Frontend Lead - Angular & Node.js Developer",
    company: "Atriina Technology Pvt. Ltd.",
    client: "1Finance",
    summary:
      "Leading the Taxation frontend team and building backend services for a FinTech company's tax-filing and financial planning platform.",
    period: "Nov 2023 – Present",
    location: "Mumbai, India",
    highlights: [
      "**Leading the Taxation frontend team**, owning the Angular architecture, sprint task planning, code reviews and mentoring developers.",
      "Built scalable **microservices with Node.js, NestJS, TypeScript and PostgreSQL** to manage customer financial data, securely handling **INR 12,000+ crore in advisory assets**.",
      "Integrated the **PhonePe payment gateway** with REST APIs, webhook handling and reconciliation logic, enabling seamless online payments for **thousands of users**.",
      "Developed the **Tax Plan Dashboard** and upgraded the application from **Angular 15 to Angular 19**, showing real-time financial summaries, tax liabilities, deductions and filing history.",
      "Designed and built the **Taxation module (ITR Forms 1 to 4 filing)** using multi-step **Angular Reactive Forms** and validation workflows to simplify tax compliance.",
      "Built a **live tax calculation engine** giving users instant feedback on income, deductions and tax-saving investments.",
      "Automated onboarding and follow-up communication by integrating **WhatsApp, SMS and Email APIs**, improving user engagement and reducing manual effort.",
      "Reduced load times by **70%** on high-traffic endpoints using **Redis caching and server-side pagination**.",
      "Collaborated with product, backend and QA teams in **Agile/Scrum** sprints to deliver features end-to-end and resolve production issues.",
    ],
  },
  {
    role: "Angular & Node.js Developer",
    company: "Atriina Technology Pvt. Ltd.",
    client: "Sage Connect",
    summary:
      "Built a complete white-labelled business application for a Dubai client, end-to-end (frontend + backend), hosted on Huawei Cloud.",
    period: "Sep 2025 – Present",
    location: "Dubai-based client (remote)",
    highlights: [
      "Built a **white-labelled business application end-to-end** (frontend + backend) using **Angular, Node.js, TypeScript and REST APIs**.",
      "Delivered client-specific branding, UI and configuration while keeping the codebase **reusable and scalable**.",
      "Developed **reusable Angular components**, forms and validations, and the backend business logic in Node.js.",
      "Integrated **Huawei Object Storage Service (OBS)** for file upload and retrieval and deployed on **Huawei Cloud Server**.",
      "Owned requirement analysis, API integration, error handling, testing, debugging and deployment support.",
    ],
  },
  {
    role: "Angular Developer",
    company: "Atriina Technology Pvt. Ltd.",
    client: "Minet",
    summary:
      "Built and maintained an FMCG web panel, including a major upgrade from Angular 8 to Angular 15 and a 70% speed improvement.",
    period: "Feb 2022 – Nov 2023",
    location: "Mumbai, India",
    highlights: [
      "Built and maintained an **FMCG web panel** using **Angular and TypeScript**.",
      "Upgraded the application from **Angular 8 to Angular 15**, adopting the latest framework features and improvements.",
      "Implemented **server-side and client-side pagination** and performance optimizations, achieving a **70% speed improvement**.",
      "Optimized project structure and dependencies to improve code maintainability and reusability.",
      "Integrated **RESTful APIs** with backend developers, improving the scalability of the client's digital platform.",
      "Supported debugging, testing, deployment and production issue resolution.",
    ],
  },
];

export const projects: Project[] = [
  {
    name: "1Finance",
    subtitle: "Taxation & Financial Applications",
    technologies: ["Angular", "Node.js", "NestJS", "TypeScript", "PostgreSQL", "Redis"],
    highlights: [
      "Developed financial and taxation applications using Angular (upgraded 15 → 19) and Node.js.",
      "Backend microservices securely handle INR 12,000+ crore in advisory assets.",
      "Worked on tax planning, taxation, ITR filing, financial dashboards, and customer financial data workflows.",
      "Implemented Angular Reactive Forms, validations, reusable components, and complex business workflows.",
      "Developed backend APIs and microservices using Node.js and NestJS.",
      "Reduced load times by 70% using Redis caching, pagination and frontend optimization.",
      "Worked on third-party API integrations and automated communication workflows.",
    ],
  },
  {
    name: "Sage Connect",
    subtitle: "Dubai · White-labeled platform",
    technologies: ["Angular", "Node.js", "TypeScript", "REST APIs", "Huawei Cloud", "Huawei OBS"],
    highlights: [
      "Developed the application end-to-end across frontend and backend.",
      "Implemented white-labeling for client-specific branding and application customization.",
      "Integrated Huawei OBS for file storage and retrieval.",
      "Worked with Huawei Cloud Server and REST API integrations.",
      "Delivered client-specific features, integrations, testing, debugging, and deployment support.",
    ],
  },
  {
    name: "Minet",
    subtitle: "FMCG Web Application",
    technologies: ["Angular", "TypeScript", "JavaScript", "REST APIs"],
    highlights: [
      "Developed and maintained an FMCG web application using Angular.",
      "Upgraded the application from Angular 8 to Angular 15 and achieved a 70% speed improvement.",
      "Implemented server-side and client-side pagination to improve performance and user experience.",
      "Implemented frontend performance enhancements to improve application response time.",
      "Optimized project structure, dependencies, and reusable components for better maintainability.",
      "Integrated RESTful APIs and collaborated with backend developers for end-to-end features.",
    ],
  },
];

export const achievements = [
  { title: "Best Team Award", date: "June 2026" },
  { title: "Star of the Month", date: "August 2025" },
  { title: "Best Supporting Member of the Year", date: "May 2025" },
  { title: "Star of the Month", date: "March 2024" },
];

export const education = [
  {
    degree: "B.Sc. Information Technology",
    institution: "Valia College of Arts, Commerce and Science",
    year: "2021",
  },
  {
    degree: "HSC",
    institution: "Anudatt Vidyalaya School and Junior College",
    year: "2018",
  },
];
