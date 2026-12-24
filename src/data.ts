/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {
  Activity,
  BootStep,
  Certification,
  ContactInfo,
  Education,
  Experience,
  Project,
  Skill,
  SkillGroup,
} from './types';

export const portfolioContact: ContactInfo = {
  name: 'Akhil Pratap Chaudhary',
  headline: 'AI & Machine Learning Undergraduate | Software, Data & AI Builder',
  location: 'Lucknow, Uttar Pradesh, India',
  phone: '+91 7572018256',
  email: 'workwithme2003@gmail.com',
  githubUrl: 'https://github.com/workwithme2003-cmyk',
  githubHandle: 'workwithme2003-cmyk',
  linkedinUrl: 'https://www.linkedin.com/in/akhil-pratap-chaudhary-307399319',
  linkedinHandle: 'akhil-pratap-chaudhary',
  summary:
    'Detail-oriented AI & Machine Learning undergraduate (B.Tech, 2028) with hands-on experience building practical software, data, and AI-driven projects through internships and coursework. Comfortable working across the full problem-solving lifecycle—from understanding requirements and analyzing data to developing reliable, user-focused solutions and communicating insights clearly. Eager to learn quickly, collaborate with cross-functional teams, and contribute meaningful impact in an internship opportunity.',
};

export const portfolioHeroMetrics = [
  { label: 'CGPA', value: '8.0 / 10' },
  { label: 'Internships', value: '02 Active/Done' },
  { label: 'Core Projects', value: '03 Shipped' },
  { label: 'Certifications', value: '05 Verified' },
];

export const portfolioEducationList: Education[] = [
  {
    degree: 'B.Tech — AI & Machine Learning',
    institution: 'Pranveer Singh Institute of Technology (PSIT), Kanpur',
    specialization: 'Artificial Intelligence & Machine Learning',
    duration: 'Sep 2024 – 2028',
    gpa: 'CGPA: 8.0 / 10',
    location: 'Kanpur, Uttar Pradesh',
    highlights: [
      'Hands-on focus on Machine Learning, LLMs & Generative AI, RAG, and Prompt Engineering',
      'Strong foundations in Python, SQL, RDBMS design, REST APIs, FastAPI, Flask, and Docker',
      'Active builder across data analytics, EDA, statistical analysis, and backend systems',
    ],
  },
  {
    degree: 'Intermediate (Class XII)',
    institution: 'Lucknow Public School, Lucknow',
    duration: '2022 – 2023',
    location: 'Lucknow, Uttar Pradesh',
  },
  {
    degree: 'High School (Class X)',
    institution: 'Tirupati Montessori School, Lucknow',
    duration: '2020 – 2021',
    location: 'Lucknow, Uttar Pradesh',
  },
];

// Primary education alias for concise views
export const portfolioEducation: Education = portfolioEducationList[0];

export const portfolioExperience: Experience[] = [
  {
    id: 'flyrank-ai',
    role: 'AI Intern',
    company: 'FlyRank AI',
    mode: 'AI Systems & Evaluation',
    tags: ['Prompt Engineering', 'Data Preprocessing', 'Responsible AI', 'LLM Evaluation'],
    highlights: [
      'Collaborate with cross-functional teams to design structured prompting and data-preprocessing workflows for AI-driven systems.',
      'Apply AI fluency and responsible AI practices to systematically evaluate AI-generated outputs for quality and reliability.',
    ],
  },
  {
    id: 'codsoft',
    role: 'Data Analytics Intern',
    company: 'CodSoft',
    mode: 'Remote',
    tags: ['Python', 'Pandas', 'EDA', 'Statistical Analysis', 'Data Visualization'],
    highlights: [
      'Conducted exploratory data analysis (EDA) on structured datasets using Python and Pandas to identify anomalies, trends, and patterns.',
      'Applied statistical analysis to validate findings and communicated technical insights clearly through visual reports.',
    ],
  },
];

export const portfolioSkillGroups: SkillGroup[] = [
  {
    id: 'programming-apis',
    title: 'Programming & Web APIs',
    subtitle: 'Core languages, web fundamentals, and API frameworks',
    items: ['Python', 'SQL', 'C', 'HTML/CSS', 'REST APIs', 'FastAPI', 'Flask', 'Streamlit'],
  },
  {
    id: 'systems-devops',
    title: 'Systems, DevOps & Tools',
    subtitle: 'Containers, CI/CD, relational databases, and version control',
    items: [
      'Docker',
      'Git',
      'GitHub',
      'GitHub Actions (CI/CD)',
      'Oracle Database',
      'PostgreSQL',
      'SQLite',
      'RDBMS',
      'CRUD Operations',
      'VS Code',
    ],
  },
  {
    id: 'ai-ml-data',
    title: 'AI / ML & Data Analysis',
    subtitle: 'Modeling, generative AI workflows, statistics, and visualization',
    items: [
      'Machine Learning',
      'LLMs & Generative AI',
      'RAG',
      'Prompt Engineering',
      'Exploratory Data Analysis (EDA)',
      'Statistical Analysis',
      'Pandas',
      'NumPy',
      'Scikit-learn',
      'PyTorch',
      'Matplotlib',
      'Seaborn',
    ],
  },
];

export const portfolioSkills: Skill[] = [
  {
    name: 'Python & Web APIs',
    category: 'language',
    level: 92,
    details: 'Python, C, REST APIs, FastAPI, Flask, Streamlit, HTML/CSS',
  },
  {
    name: 'AI / ML & GenAI',
    category: 'ai-ml',
    level: 88,
    details: 'Machine Learning, LLMs, RAG, Prompt Engineering, Scikit-learn, PyTorch',
  },
  {
    name: 'Data Analysis & EDA',
    category: 'ai-ml',
    level: 90,
    details: 'EDA, Statistical Analysis, Pandas, NumPy, Matplotlib, Seaborn',
  },
  {
    name: 'Databases & SQL',
    category: 'database',
    level: 88,
    details: 'SQL, Oracle Database, PostgreSQL, SQLite, RDBMS, CRUD Operations',
  },
  {
    name: 'DevOps & Tooling',
    category: 'tool',
    level: 85,
    details: 'Docker, Git, GitHub, GitHub Actions (CI/CD), VS Code',
  },
];

export const portfolioProjects: Project[] = [
  {
    id: 'anondoubt',
    title: 'Anondoubt',
    subtitle: 'Anonymous Q&A Platform & Authentication Project',
    link: 'https://github.com/workwithme2003-cmyk/Anondoubt',
    description:
      'An anonymous Q&A and doubt-resolution platform enabling secure peer discussions while preserving user privacy and access control.',
    category: 'web',
    categoryLabel: 'WEB & AUTH',
    tech: ['REST APIs', 'Authentication', 'Session Handling', 'Python / Web', 'SQL'],
    details: [
      'Developed an anonymous Q&A and doubt-resolution platform enabling peer discussions while preserving user privacy.',
      'Implemented user authentication and real-time response workflows to strengthen access control, reliability, and usability.',
      'Structured backend API endpoints and session handling to keep anonymous posting secure, consistent, and resilient across users.',
    ],
    simulationLogs: [
      '>>> Booting Anondoubt API Gateway & Session Service...',
      '>>> Verifying authentication middleware and token integrity... OK',
      '>>> Initializing anonymous identity masking layer... ACTIVE',
      '>>> Registering REST endpoints: /auth, /questions, /replies, /sessions',
      '>>> Dispatching peer doubt payload with privacy-preserving headers...',
      '>>> Real-time response workflow synchronized across active clients.',
      '>>> STATUS: ANONDOUBT SECURE & OPERATIONAL.',
    ],
  },
  {
    id: 'crud-management',
    title: 'CRUD Management System',
    subtitle: 'Secure Database Application Project',
    link: 'https://github.com/workwithme2003-cmyk/CRUD-Management-System',
    liveUrl: 'https://workwithme2003-cmyk.github.io/CRUD-Management-System/',
    description:
      'A structured relational database application supporting reliable create, read, update, and delete workflows with strict validation and safe SQL queries.',
    category: 'database',
    categoryLabel: 'DATABASE APP',
    tech: ['SQL', 'RDBMS', 'Parameterized Queries', 'Form Validation', 'CRUD Operations'],
    details: [
      'Built a structured data-management application supporting create, read, update, and delete (CRUD) operations for accurate record handling.',
      'Designed a front-end interface with strict input and form validation to maintain data integrity during entry and retrieval.',
      'Applied relational schema design and parameterized SQL queries to keep lookups consistent and protect against malformed inputs.',
    ],
    simulationLogs: [
      '>>> Connecting to Relational Database Engine (RDBMS)...',
      '>>> Verifying normalized schema constraints & foreign keys... OK',
      '>>> Loading parameterized SQL query bindings (injection-safe)... ACTIVE',
      '>>> Running client-side & server-side input validation tests...',
      '>>> Executing CRUD cycle: CREATE -> READ -> UPDATE -> DELETE [PASS]',
      '>>> Confirming transaction consistency and clean record lookups...',
      '>>> STATUS: CRUD SYSTEM INTEGRITY 100% VERIFIED.',
    ],
  },
  {
    id: 'data-analytics-segmentation',
    title: 'Data Analytics & Customer Segmentation',
    subtitle: 'Python & Anomaly Analysis Project',
    link: 'https://github.com/workwithme2003-cmyk/codsoft_tasks',
    description:
      'End-to-end sales auditing, K-Means customer segmentation, product-pricing scraping, and interactive visual reporting pipeline.',
    category: 'data',
    categoryLabel: 'AI & DATA',
    tech: ['Python', 'Pandas', 'Scikit-learn', 'K-Means', 'Matplotlib', 'Seaborn'],
    details: [
      'Cleaned and audited sales datasets with Python and Pandas, detecting missing values, duplicates, and outliers to protect data quality.',
      'Applied K-Means clustering to segment customers, scraped product-pricing data, and built an interactive dashboard for sales reporting.',
      'Evaluated cluster quality and visualized segment profiles using Matplotlib and Seaborn to communicate clear, evidence-backed findings.',
    ],
    simulationLogs: [
      '>>> Loading raw sales & product-pricing datasets into Pandas...',
      '>>> Auditing missing values, duplicate rows & statistical outliers...',
      '>>> Scaling behavioral features for K-Means clustering pipeline...',
      '>>> Evaluating cluster separation & silhouette quality metrics...',
      '>>> Rendering customer segment profiles via Matplotlib & Seaborn...',
      '>>> Publishing interactive sales reporting dashboard snapshots...',
      '>>> STATUS: SEGMENTATION INSIGHTS READY FOR REVIEW.',
    ],
  },
];

export const portfolioCertifications: Certification[] = [
  {
    id: 'oracle-db',
    title: 'Oracle Database Fundamentals',
    issuer: 'Oracle',
    verifiedNote: 'Verified Credential',
  },
  {
    id: 'google-ds',
    title: 'Foundations of Data Science',
    issuer: 'Google',
    platform: 'Coursera',
    credentialId: 'TS8W75KQC7CT',
  },
  {
    id: 'ibm-eda',
    title: 'Exploratory Data Analysis for ML',
    issuer: 'IBM',
    platform: 'Coursera',
    credentialId: 'RBAWK3UYESGA',
  },
  {
    id: 'codsoft-da',
    title: 'Data Analytics Internship',
    issuer: 'CodSoft',
    credentialId: '8cf389f',
  },
  {
    id: 'infosys-html5',
    title: 'HTML5 - The Language',
    issuer: 'Infosys Springboard',
    date: 'Completed Sep 2025',
    verifiedNote: 'Verified via onwingspan.com',
  },
];

export const portfolioActivities: Activity[] = [
  {
    id: 'ai-for-all',
    title: 'AI & Cybersecurity Awareness — “AI for All” Initiative',
    organization: 'MPIT-CoE & TCS Foundation (via TCS iON)',
    badge: 'Guinness World Records',
    date: 'Apr 2026',
    credentialId: '8770-31551503-1016',
    description:
      'Completed the program offered by MPIT-CoE in partnership with the TCS Foundation via TCS iON.',
  },
  {
    id: 'bharat-ai',
    title: 'The Bharat AI Initiative — ChatGPT for Students',
    organization: 'HCL GUVI, Powered by OpenAI',
    badge: 'Hands-on AI Training',
    date: 'Sep 2026',
    credentialId: '14z6eT03r1597m488v',
    description:
      'Completed hands-on training in structured prompting techniques and responsible AI practices.',
  },
  {
    id: 'campuscrew',
    title: 'CampusCrew Ambassador Program',
    organization: 'CampusCrew',
    badge: 'Certificate of Excellence',
    date: 'Dec 2026',
    description:
      'Recognized as a top performer in CampusCrew quizzes and selected for the CampusCrew Ambassador Program.',
  },
  {
    id: 'unstop-ml-quiz',
    title: 'ML Quiz Competition (Unstop)',
    organization: 'Knowledge Institute of Technology (KIoT), Tamil Nadu',
    badge: 'Competition',
    description:
      'Participated in the machine learning quiz competition organized by Knowledge Institute of Technology (KIoT), Tamil Nadu.',
  },
  {
    id: 'gemini-bharat',
    title: 'Gemini for Bharat Challenge',
    organization: 'Sattva Human | Google for Education',
    badge: 'Certificate of Participation',
    description:
      'Awarded for attending the Gemini for Bharat Challenge conducted by Sattva Human.',
  },
];

export const bootSequence: BootStep[] = [
  { text: 'BIOS Version 5.0 (C) 2026 AP_CHAUDHARY SYSTEMS', delay: 100, type: 'info' },
  { text: 'Memory Check: AI/ML Stack & Data Pipelines ... OK', delay: 140, type: 'info' },
  { text: 'Mounting Resume Envelope: AKHIL_PRATAP_CHAUDHARY.pdf', delay: 180, type: 'info' },
  { text: 'Loading Education: B.Tech AI & ML | PSIT Kanpur (CGPA 8.0)', delay: 120, type: 'info' },
  { text: 'Loading Experience: FlyRank AI | CodSoft ... Verified', delay: 140, type: 'success' },
  { text: 'Indexing Projects: Anondoubt, CRUD System, Segmentation', delay: 120, type: 'info' },
  { text: 'Verifying Certifications: Oracle, Google, IBM, Infosys ...', delay: 180, type: 'info' },
  { text: 'Establishing Secure Gateway ...', delay: 180, type: 'info' },
  { text: 'GitHub & LinkedIn Nodes: ONLINE', delay: 120, type: 'success' },
  { text: 'CRT Deflection Calibration: 60Hz Optimal', delay: 120, type: 'success' },
  { text: 'DECRYPTING PORTFOLIO INTERFACE...', delay: 160, type: 'warning' },
  { text: 'SYSTEM ACCESS GRANTED || WELCOME RECRUITER', delay: 220, type: 'success' },
];

export const helpCommands = [
  { name: 'help', desc: 'Display all available commands' },
  { name: 'about', desc: 'Professional summary & headline' },
  { name: 'experience', desc: 'Internships at FlyRank AI & CodSoft' },
  { name: 'education', desc: 'B.Tech AI & ML and academics' },
  { name: 'skills', desc: 'Core technical skills & levels' },
  { name: 'projects', desc: 'Featured projects (try "project 1")' },
  { name: 'certs', desc: 'Verified certifications & IDs' },
  { name: 'activities', desc: 'Recognitions & extracurriculars' },
  { name: 'contact', desc: 'Email, phone, GitHub & LinkedIn' },
  { name: 'matrix', desc: 'Toggle matrix rain overlay' },
  { name: 'theme', desc: 'Cycle blueprint ink theme' },
  { name: 'audio', desc: 'Toggle retro key & hum audio' },
  { name: 'clear', desc: 'Clear terminal history' },
];
