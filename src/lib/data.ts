/* ------------------------------------------------------------------ */
/* All editorial content for the site, in one place.                    */
/* ------------------------------------------------------------------ */

export type MockupKind = 'hrms' | 'teamflow' | 'store' | 'todo'

export interface Project {
  id: string
  index: string // "01"
  category: string
  title: string
  subtitle: string
  description: string
  tags: string[]
  scope: string
  github?: string
  mockup: MockupKind
  overview: string
  highlights: string[]
  stackNote: string
  privateNote?: string
}

export const PROJECTS: Project[] = [
  {
    id: 'aryavratt-hrms',
    index: '01',
    category: 'Full-Stack Prototype',
    title: 'Aryavratt HRMS',
    subtitle: 'College HR management system built for institutional workflows',
    description:
      'A full-stack university HR platform engineered with strict authentication, role-based access control, and configurable approval workflows across nine core academic and administrative modules.',
    tags: ['Next.js', 'React', 'TypeScript', 'NestJS', 'PostgreSQL', 'Prisma ORM'],
    scope: '9+ modules, RBAC & approval workflows',
    github: 'https://github.com/advayaJ/college-hrms',
    mockup: 'hrms',
    overview:
      'Aryavratt HRMS is a full-stack institutional HR platform designed for colleges and universities, engineered end-to-end with strict authentication and role-based access control. Nine core academic and administrative modules run on configurable approval workflows, so every request — from leave applications to payroll revisions — moves through the right chain of approvers with a clean status trail.',
    highlights: [
      'Nine modules spanning employees, attendance, leave, payroll, recruitment, faculty workload, performance, documents, and reports.',
      'Authentication paired with granular role-based access control that restricts features cleanly by user role.',
      'Configurable approval workflows with live status tracking across every institutional request.',
      'Prisma ORM schema over PostgreSQL, modeling normalized academic and administrative entities.',
    ],
    stackNote: 'Next.js · React · TypeScript · NestJS · PostgreSQL · Prisma ORM',
  },
  {
    id: 'teamflow',
    index: '02',
    category: 'Full-Stack Web App',
    title: 'TEAMFLOW',
    subtitle: 'Team and project management workspace',
    description:
      'A collaborative workspace for managing users, projects, and tasks—complete with threaded comments, notifications, activity tracking, backend API integration, and seeded demo data.',
    tags: ['Next.js', 'React', 'MongoDB', 'Node.js', 'REST APIs'],
    scope: 'End-to-end workspace, comments & activity feed',
    mockup: 'teamflow',
    overview:
      'TEAMFLOW is a collaborative workspace for managing users, projects, and tasks in one place. The application covers threaded comments, notifications, and activity tracking, all wired through a backend API layer with seeded demo data so every screen is populated and testable from the first login.',
    highlights: [
      'User, project, and task management with a clean document structure in MongoDB.',
      'Threaded comments and notifications flowing through the backend API.',
      'Activity tracking that records project events as they happen.',
      'Seeded demo data powering an end-to-end walkthrough with zero setup.',
    ],
    stackNote: 'Next.js · React · MongoDB · Node.js · REST APIs',
    privateNote:
      'Demonstration build — this walkthrough covers the full technical scope of the application.',
  },
  {
    id: 'sasta-mart',
    index: '03',
    category: 'Frontend E-Commerce',
    title: 'Sasta Mart',
    subtitle: 'Dynamic shopping cart web application',
    description:
      'A responsive storefront powered by live product data from the FakeStore API, featuring add/remove cart state, Local Storage persistence, and dynamic discount calculations.',
    tags: ['HTML', 'CSS', 'JavaScript', 'FakeStore API', 'LocalStorage'],
    scope: 'Live API catalog, persistent cart & discount logic',
    github: 'https://github.com/advayaJ/sasta-mart-shopping-cart',
    mockup: 'store',
    overview:
      'Sasta Mart is a responsive storefront powered by live product data from the FakeStore API. The cart state supports add and remove flows with Local Storage persistence, and a discount engine recalculates totals automatically as the basket changes.',
    highlights: [
      'Live catalog fetched and rendered from the FakeStore API on every visit.',
      'Persistent cart state in Local Storage, surviving refreshes and reopened tabs.',
      'Automatic discount calculations applied to the running basket total.',
      'A responsive grid that holds up from a single-column phone screen to desktop.',
    ],
    stackNote: 'HTML · CSS · JavaScript · FakeStore API · LocalStorage',
  },
  {
    id: 'glass-todo',
    index: '04',
    category: 'UI & Interaction',
    title: 'Glassmorphism To-Do List',
    subtitle: 'Frosted-glass task manager in vanilla JavaScript',
    description:
      'An interface study focused on translucent glassmorphism depth, clean visual hierarchy, and crisp daily task management built purely with HTML, CSS, and JavaScript.',
    tags: ['HTML', 'CSS', 'JavaScript', 'Glassmorphism UI'],
    scope: 'Zero-framework interactive UI build',
    github: 'https://github.com/advayaJ/To-Do-list-',
    mockup: 'todo',
    overview:
      'An interface study in translucency. The to-do list is built purely with HTML, CSS, and JavaScript, exploring frosted-glass depth, clean visual hierarchy, and crisp toggle states for daily task management — no frameworks, no build step.',
    highlights: [
      'Frosted-glass depth layered with backdrop blur and translucent surfaces.',
      'Clean visual hierarchy kept readable on top of a busy gradient backdrop.',
      'Crisp task toggle states with smooth check and clear interactions.',
      'A zero-framework build — plain HTML, CSS, and JavaScript end to end.',
    ],
    stackNote: 'HTML · CSS · JavaScript · Glassmorphism UI',
  },
]

export interface Capability {
  index: string // "01"
  title: string
  description: string
}

export const CAPABILITIES: Capability[] = [
  {
    index: '01',
    title: 'Full-Stack Web Apps',
    description:
      'End-to-end web applications built from scratch with React, Next.js, and TypeScript for clarity, speed, and structure.',
  },
  {
    index: '02',
    title: 'Backend & API Engineering',
    description:
      'Modular server architectures and REST APIs built with Node.js and NestJS that keep business logic clean and maintainable.',
  },
  {
    index: '03',
    title: 'Database Architecture',
    description:
      'Well-structured relational and NoSQL data models powered by PostgreSQL, MongoDB, and Prisma ORM.',
  },
  {
    index: '04',
    title: 'Auth & Role-Based Systems',
    description:
      'Secure authentication pipelines and granular role-based access control (RBAC) restricting features cleanly by user role.',
  },
  {
    index: '05',
    title: 'Responsive Frontend & UI',
    description:
      'Interfaces engineered to feel crisp, fluid, and accessible across desktop and mobile without unnecessary bloat.',
  },
]

export const TECH_PILLS = [
  'Next.js',
  'React',
  'TypeScript',
  'NestJS',
  'Node.js',
  'PostgreSQL',
  'MongoDB',
  'Prisma ORM',
]

export interface ProcessStep {
  index: string
  title: string
  description: string
}

export const PROCESS: ProcessStep[] = [
  {
    index: '01',
    title: 'Discover & Scope',
    description:
      'Clarify user flows, roles, and core system requirements before writing a single line of code.',
  },
  {
    index: '02',
    title: 'Data & Architecture',
    description:
      'Model database schemas, API contracts, and permission boundaries so the foundation stays clean.',
  },
  {
    index: '03',
    title: 'Build & Connect',
    description:
      'Develop typed frontend views and backend services side by side, wiring live state, auth, and persistence.',
  },
  {
    index: '04',
    title: 'Refine & Ship',
    description:
      'Tighten responsiveness, interaction timing, and edge cases so the application performs cleanly in the browser.',
  },
]

export interface Faq {
  question: string
  answer: string
}

export const FAQS: Faq[] = [
  {
    question: 'What kind of projects do you build?',
    answer:
      'Mostly full-stack web applications: an institutional HRMS platform, a team and project management workspace, an API-driven storefront, and focused interface studies. The common thread is a structured backend, a clean data model, and a responsive interface on top.',
  },
  {
    question: 'What is your primary tech stack?',
    answer:
      'React, Next.js, and TypeScript on the frontend; Node.js with NestJS on the backend; PostgreSQL and MongoDB for data, modeled through Prisma ORM. For lighter builds I work with plain HTML, CSS, and JavaScript.',
  },
  {
    question: 'Can I explore the source code of your projects?',
    answer:
      'Yes — most of the featured builds are public on GitHub. Every work card above carries a direct link to its repository, and TEAMFLOW includes a full technical walkthrough on this site.',
  },
  {
    question: 'How do you approach building a new application?',
    answer:
      'In four stages: discover and scope the flows, model the data and architecture, build the frontend and backend side by side, then refine responsiveness and edge cases before shipping. You can see the full engineering process above.',
  },
  {
    question: 'Do you collaborate on hackathons and technical builds?',
    answer:
      'Yes. I was a participant at the Qualcomm Hackathon at RVCE College, Bengaluru, working under hackathon constraints to architect and prototype working technical builds. I enjoy the pace and focus of team builds like that.',
  },
  {
    question: 'What is the best way to reach you?',
    answer:
      'Email is the fastest: jakatiabhinav39@gmail.com. Tap the address anywhere on this site to copy it, or use the Write to me buttons to open the contact panel. LinkedIn and GitHub are linked in the footer too.',
  },
]

export interface ResumeRow {
  label: string
  title: string
  meta: string
  description: string
}

export const RESUME_ROWS: ResumeRow[] = [
  {
    label: 'Education',
    title: 'B.E., Computer Science & Engineering (Data Science)',
    meta: '2024 – 2028',
    description:
      'Bangalore Institute of Technology, Bengaluru · 5th Semester · CGPA: 8.43.',
  },
  {
    label: 'Featured Build',
    title: 'Aryavratt HRMS — Full-Stack Prototype',
    meta: 'NestJS · Next.js · PostgreSQL',
    description:
      'Multi-module institutional HR platform with Prisma ORM, authentication, and granular role-based access control.',
  },
  {
    label: 'Hackathon',
    title: 'Qualcomm Hackathon',
    meta: 'RVCE College, Bengaluru',
    description:
      'Participant — collaborated under hackathon constraints to architect and prototype working technical builds.',
  },
]

export const TOOLS = [
  'Python',
  'Java',
  'C',
  'C++',
  'TypeScript',
  'JavaScript',
  'React.js',
  'Next.js',
  'Node.js',
  'NestJS',
  'PostgreSQL',
  'MongoDB',
  'Prisma ORM',
  'HTML/CSS',
  'Git',
  'GitHub',
]

export const MANIFESTO_COLUMNS = [
  {
    index: '01',
    title: 'What I do',
    body: 'Full-stack web applications engineered from scratch—combining structured backend APIs, relational and NoSQL databases, and responsive React interfaces.',
  },
  {
    index: '02',
    title: 'How I build',
    body: 'Modular codebases grounded in clean data modeling, role-based access control, and thoughtful UI states that stay fast across every screen size.',
  },
  {
    index: '03',
    title: 'What stands out',
    body: 'Systems that load quickly, scale predictably, and feel intuitive from the first click to the deepest workflow.',
  },
]
