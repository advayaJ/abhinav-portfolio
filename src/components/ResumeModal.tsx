import { AnimatePresence, motion } from 'framer-motion'
import { Printer, X } from 'lucide-react'
import { PROFILE } from '../config/assets'
import { useApp } from '../context/AppContext'
import { useBodyScrollLock } from './primitives'

const EASE = [0.22, 1, 0.36, 1] as const

/* Sanitized résumé sheet content — mirrors the real PDF, per site guardrails:
   public contact is email + LinkedIn + GitHub only. */
const SHEET = {
  summary:
    'Computer Science and Engineering (Data Science) undergraduate with hands-on experience building full-stack web applications using React, Next.js, Node.js, NestJS, PostgreSQL, and MongoDB. Comfortable with Python, Java, and C, with project work in authentication, role-based access control, and database-backed applications.',
  education: {
    school: 'Bangalore Institute of Technology, Bengaluru',
    years: '2024 – 2028 (Expected)',
    degree: 'Bachelor of Engineering (B.E.), Computer Science and Engineering (Data Science)',
    detail: 'CGPA: 8.43 · Currently in 5th Semester (3rd Year)',
  },
  skills: [
    ['Programming Languages', 'Python, Java, C, C++ (basic)'],
    ['Web Development', 'HTML, CSS, JavaScript, TypeScript, React.js, Node.js, NestJS, Next.js (basic)'],
    ['Databases', 'PostgreSQL, MongoDB, Prisma ORM'],
    ['Tools', 'Git, GitHub'],
  ],
  projects: [
    {
      name: 'Aryavratt HRMS — College HR Management System (Prototype)',
      link: 'github.com/advayaJ/college-hrms',
      points: [
        'Built a full-stack HRMS prototype for colleges and universities using Next.js, React, TypeScript, NestJS, PostgreSQL, and Prisma ORM.',
        'Implemented authentication and role-based access control to restrict features by user role.',
        'Developed modules for employee management, attendance, leave, payroll, recruitment, faculty workload, performance, documents, and reports, with configurable approval workflows.',
      ],
    },
    {
      name: 'TEAMFLOW — Team and Project Management Application',
      points: [
        'Built a team and project management application using Next.js and MongoDB, with user, project, and task management.',
        'Added comments, notifications, and activity tracking, with backend API integration and seeded demo data.',
      ],
    },
    {
      name: 'Sasta Mart — Shopping Cart Web Application',
      link: 'github.com/advayaJ/sasta-mart-shopping-cart',
      points: [
        'Built with HTML, CSS, and JavaScript; fetched product data dynamically from the FakeStore API.',
        'Implemented add/remove cart functionality with Local Storage persistence, discount logic, and a responsive UI.',
      ],
    },
    {
      name: 'Glassmorphism To-Do List',
      link: 'github.com/advayaJ/To-Do-list-',
      points: [
        'Built with HTML, CSS, and JavaScript with a glassmorphism-inspired interface and task management functionality.',
      ],
    },
  ],
  hackathon:
    'Participant, Qualcomm Hackathon — RVCE College, Bengaluru. Collaborated under hackathon constraints to architect and prototype working technical builds.',
}

/** In-browser résumé preview with a working Print / Save as PDF button. */
export function ResumeModal() {
  const { resumeOpen, closeResume } = useApp()
  useBodyScrollLock(resumeOpen)

  return (
    <AnimatePresence>
      {resumeOpen && (
        <div className="fixed inset-0 z-[96]" role="dialog" aria-modal="true" aria-label="Résumé preview">
          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={closeResume}
            aria-label="Close résumé preview"
            className="absolute inset-0 bg-ink/50 backdrop-blur-[6px] dark:bg-void/80"
          />

          <motion.div
            initial={{ opacity: 0, y: 34, scale: 0.975 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.98 }}
            transition={{ duration: 0.45, ease: EASE }}
            className="absolute inset-0 flex flex-col items-center overflow-hidden p-4 md:p-8"
          >
            {/* Toolbar (hidden when printing) */}
            <div className="resume-no-print mb-4 flex w-full max-w-[820px] items-center justify-between gap-3 rounded-full border border-line bg-card px-4 py-2.5 shadow-xl dark:border-linedark dark:bg-graphite">
              <p className="mono-label text-ink2 dark:text-dim">RÉSUMÉ · 1 PAGE</p>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => window.print()}
                  className="btn-primary !px-4 !py-1.5 font-mono text-[11.5px]"
                >
                  <Printer className="h-3.5 w-3.5" aria-hidden />
                  Print / Save as PDF
                </button>
                <button
                  onClick={closeResume}
                  aria-label="Close"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-line text-ink transition hover:bg-ink hover:text-paper dark:border-linedark dark:text-white dark:hover:bg-white dark:hover:text-coal"
                >
                  <X className="h-4 w-4" aria-hidden />
                </button>
              </div>
            </div>

            {/* The printed sheet */}
            <div className="resume-sheet w-full max-w-[820px] flex-1 overflow-y-auto rounded-xl border border-line bg-white text-ink shadow-[0_40px_90px_-30px_rgba(0,0,0,0.5)]">
              <div className="p-7 md:p-10">
                {/* Header */}
                <header className="border-b-2 border-ink pb-5">
                  <h2 className="display text-[2rem] text-ink md:text-[2.6rem]">
                    {PROFILE.name.toUpperCase()}
                  </h2>
                  <p className="mt-3 font-mono text-[12.5px] leading-relaxed text-coal2">
                    {PROFILE.email}&nbsp;&nbsp;|&nbsp;&nbsp;{PROFILE.location}
                    <br />
                    LinkedIn: linkedin.com/in/abhinav-jakati-2b7115215&nbsp;&nbsp;|&nbsp;&nbsp;GitHub:
                    github.com/advayaJ
                  </p>
                </header>

                {/* Summary */}
                <SheetBlock label="Professional Summary">
                  <p className="text-[14px] leading-relaxed text-coal2">{SHEET.summary}</p>
                </SheetBlock>

                {/* Education */}
                <SheetBlock label="Education">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <p className="text-[15px] font-bold text-ink">{SHEET.education.school}</p>
                    <p className="font-mono text-[12px] text-coal2">{SHEET.education.years}</p>
                  </div>
                  <p className="mt-1 text-[14px] text-coal2">{SHEET.education.degree}</p>
                  <p className="mt-0.5 font-mono text-[12px] text-coal2">{SHEET.education.detail}</p>
                </SheetBlock>

                {/* Skills */}
                <SheetBlock label="Technical Skills">
                  <dl className="space-y-1.5">
                    {SHEET.skills.map(([k, v]) => (
                      <div key={k} className="grid grid-cols-1 gap-0.5 sm:grid-cols-[190px_1fr]">
                        <dt className="text-[13.5px] font-bold text-ink">{k}</dt>
                        <dd className="text-[14px] text-coal2">{v}</dd>
                      </div>
                    ))}
                  </dl>
                </SheetBlock>

                {/* Projects */}
                <SheetBlock label="Projects">
                  <div className="space-y-4">
                    {SHEET.projects.map((p) => (
                      <div key={p.name}>
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <p className="text-[14.5px] font-bold text-ink">{p.name}</p>
                          {p.link && (
                            <span className="font-mono text-[11.5px] text-coal2">{p.link}</span>
                          )}
                        </div>
                        <ul className="mt-1.5 space-y-1">
                          {p.points.map((pt) => (
                            <li key={pt} className="flex gap-2 text-[13.5px] leading-relaxed text-coal2">
                              <span aria-hidden className="mt-[8px] h-1 w-1 shrink-0 rounded-full bg-coal2" />
                              {pt}
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </SheetBlock>

                {/* Hackathon */}
                <SheetBlock label="Hackathon Participation">
                  <p className="text-[14px] leading-relaxed text-coal2">{SHEET.hackathon}</p>
                </SheetBlock>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}

function SheetBlock({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <section className="mt-6">
      <p className="mono-label border-b border-[rgba(20,20,19,0.12)] pb-2 text-ink">{label}</p>
      <div className="pt-3">{children}</div>
    </section>
  )
}
