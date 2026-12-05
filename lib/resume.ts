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
  yearsOfExperience: 5,
  email: "vikaslalevpl@gmail.com",
  phone: "7738768926",
  linkedin: "https://www.linkedin.com/in/vikas-lale",
  linkedinLabel: "linkedin.com/in/vikas-lale",
  tagline:
    "I build complete web applications — the screens users see (Angular) and the servers, APIs and databases behind them (Node.js, NestJS, PostgreSQL). 5 years of experience in finance, taxation, and FMCG projects.",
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
  { label: "Total experience", value: "5 years" },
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
  "Angular & Node.js Developer with 5 years of experience in designing, developing, and maintaining scalable web applications. Currently leading the Taxation frontend at 1Finance. Strong hands-on experience in Angular, TypeScript, JavaScript, Node.js, NestJS, REST APIs, PostgreSQL, Redis, and MongoDB.",
  "Experienced in developing both frontend and backend applications, building RESTful APIs and microservices, integrating third-party services, implementing performance optimizations, and developing complex business workflows.",
  "Worked on financial, taxation, FMCG, and Dubai-based client projects, including white-labeled applications, Huawei Cloud Server, Huawei Object Storage Service (OBS), payment gateway integration, API integrations, and enterprise web applications.",
  "Strong understanding of application performance, reusable component development, API integration, database-driven applications, debugging, testing, and end-to-end feature delivery in Agile environments.",
];

export const highlights = [
  { value: "5+", label: "Years experience" },
  { value: "Lead", label: "Taxation frontend" },
  { value: "4", label: "Company awards" },
  { value: "8 → 15", label: "Angular upgrade delivered" },
];

export const skills: SkillGroup[] = [
  {
    category: "Frontend",
    description: "The part of a website users see and click",
    items: ["Angular", "TypeScript", "JavaScript", "RxJS", "HTML5", "CSS3"],
  },
  {
    category: "Backend",
    description: "Servers and APIs that process data behind the scenes",
    items: ["Node.js", "NestJS", "REST APIs", "Microservices"],
  },
  {
    category: "Databases",
    description: "Storing and fetching application data",
    items: ["PostgreSQL", "MongoDB", "Redis"],
  },
  {
    category: "Cloud & Storage",
    description: "Hosting applications and storing files online",
    items: ["Huawei Cloud Server", "Huawei OBS", "AWS S3"],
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
      "API Integration",
      "Performance Optimization",
      "Reactive Forms",
      "Client-Side & Server-Side Pagination",
      "Agile / Scrum",
    ],
  },
];

export const experience: Experience[] = [
  {
    role: "Frontend Lead (Taxation) · Angular & Node.js Developer",
    company: "Atriina Technology Pvt. Ltd.",
    client: "1Finance",
    summary:
      "Currently leading the Taxation frontend team, while also building backend services — for a FinTech company's tax-filing and financial planning applications.",
    period: "Nov 2023 – Present",
    highlights: [
      "**Currently leading the Taxation frontend** — owning the Angular architecture, task planning, code reviews, and guiding the team.",
      "Developed and maintained **large-scale Angular applications** for financial and taxation use cases.",
      "Built the **Tax Plan Dashboard** and **ITR Forms 1–4** workflows using **multi-step Angular Reactive Forms** with real-time tax calculation.",
      "Developed scalable backend microservices using **Node.js, NestJS, and PostgreSQL** for customer financial data.",
      "Integrated **PhonePe payment gateway** with webhook handling and payment reconciliation.",
      "Integrated **WhatsApp, SMS, and Email APIs** for automated customer communication.",
      "Improved API response time using **Redis caching and server-side pagination**.",
      "Worked on application performance optimization, debugging, and code quality improvements.",
      "Coordinated with product, backend, and QA teams to deliver end-to-end features and resolve production issues.",
    ],
  },
  {
    role: "Angular & Node.js Developer",
    company: "Atriina Technology Pvt. Ltd.",
    client: "Sage Connect",
    summary:
      "Built a complete white-labelled business application for a Dubai client, end-to-end (frontend + backend), hosted on Huawei Cloud.",
    period: "Sep 2025 – Present",
    location: "Dubai-Based Project",
    highlights: [
      "Developed the application **end-to-end (frontend + backend)** using Angular, Node.js, TypeScript, and REST APIs.",
      "Built a **white-labeled application** customized for client-specific branding, UI, and configurations.",
      "Developed **reusable Angular components**, forms, validations, and backend business logic in Node.js.",
      "Integrated **Huawei Object Storage Service (OBS)** for file upload and retrieval; deployed on **Huawei Cloud Server**.",
      "Implemented frontend-backend integration using **RESTful APIs**, including validations and error handling.",
      "Implemented client-specific customizations while keeping the application reusable and scalable.",
      "Handled requirement analysis, integration, testing, debugging, and deployment support.",
    ],
  },
  {
    role: "Angular Developer",
    company: "Atriina Technology Pvt. Ltd.",
    client: "Minet",
    summary:
      "Maintained and improved an FMCG web application, including a major upgrade from Angular 8 to Angular 15 and performance improvements.",
    period: "Feb 2022 – Nov 2023",
    highlights: [
      "Developed and maintained an **FMCG web application** using Angular.",
      "Upgraded the application from **Angular 8 to Angular 15**.",
      "Implemented **server-side and client-side pagination** to improve performance and user experience.",
      "Implemented **frontend performance enhancements** to improve application response time.",
      "Optimized project structure, dependencies, and reusable components for better maintainability.",
      "Integrated RESTful APIs and collaborated with backend developers for end-to-end feature development.",
      "Participated in debugging, testing, deployment support, and production issue resolution.",
    ],
  },
];

export const projects: Project[] = [
  {
    name: "1Finance",
    subtitle: "Taxation & Financial Applications",
    technologies: ["Angular", "Node.js", "NestJS", "TypeScript", "PostgreSQL", "Redis"],
    highlights: [
      "Developed financial and taxation applications using Angular and Node.js.",
      "Worked on tax planning, taxation, ITR filing, financial dashboards, and customer financial data workflows.",
      "Implemented Angular Reactive Forms, validations, reusable components, and complex business workflows.",
      "Developed backend APIs and microservices using Node.js and NestJS.",
      "Implemented performance optimization using caching, pagination, and frontend optimization techniques.",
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
      "Upgraded the application from Angular 8 to Angular 15 with modern framework features.",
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
