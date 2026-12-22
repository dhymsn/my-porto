"use client";

import { motion } from "framer-motion";

interface SkillCategory {
  title: string;
  icon: React.ReactNode;
  skills: string[];
}

interface TechnicalStackProps {
  t?: {
    greeting?: string;
    title?: string;
    subtitle?: string;
  };
}

const skillCategories: SkillCategory[] = [
  {
    title: "Languages",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
        <polyline points="16 18 22 12 16 6" />
        <polyline points="8 6 2 12 8 18" />
      </svg>
    ),
    skills: ["PHP", "JavaScript", "TypeScript", "SQL"],
  },
  {
    title: "Backend",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
        <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
        <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
        <line x1="12" y1="22.08" x2="12" y2="12" />
      </svg>
    ),
    skills: ["CodeIgniter", "Laravel", "Node.js"],
  },
  {
    title: "Frontend",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
        <rect width="18" height="18" x="3" y="3" rx="2" />
        <path d="M3 9h18" />
        <path d="M9 21V9" />
      </svg>
    ),
    skills: ["React", "Next.js", "Tailwind CSS", "Bootstrap", "jQuery (AJAX)", "Highcharts"],
  },
  {
    title: "Database",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
        <ellipse cx="12" cy="5" rx="9" ry="3" />
        <path d="M3 5V19A9 3 0 0 0 21 19V5" />
        <path d="M3 12A9 3 0 0 0 21 12" />
      </svg>
    ),
    skills: ["MySQL", "PostgreSQL", "SQL Server 2008 R2"],
  },
  {
    title: "API & Integrations",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
        <path d="M12 22v-5" />
        <path d="M9 8V2" />
        <path d="M15 8V2" />
        <path d="M18 8v5a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V8Z" />
      </svg>
    ),
    skills: [
      "RESTful API Design",
      "Payment Gateways (Midtrans, Xendit)",
      "Google Drive API",
    ],
  },
  {
    title: "Tools & Workflow",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
        <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
      </svg>
    ),
    skills: [
      "Git (GitHub / GitLab)",
      "Apache",
      "Trello",
      "Ticketing System (Issue Tracking)",
    ],
  },
  {
    title: "Professional & Soft Skills",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
    skills: [
      "Cross-Functional Collaboration",
      "Incident Triage & Root Cause Analysis (RCA)",
      "Distributed Remote Team",
    ],
  },
];

export function TechnicalStack({ t }: TechnicalStackProps) {
  return (
    <section id="stack" className="px-6 py-24 max-w-[1200px] mx-auto">
      {/* Header Label */}
      <div className="flex items-center gap-4 mb-8">
        <span className="font-seriftext-sm md:text-base font-bold italic uppercase tracking-[0.15em] text-white transition-colors duration-300 shrink-0">
          {t?.greeting}
        </span>
        <hr className="flex-1 border-0 border-t border-white/80 dark:border-white/75 transition-colors duration-300 mt-3" />
      </div>

      {/* Subtitle */}
      <div className="mb-14 max-w-2xl">
        <h3 className="font-serif text-2xl md:text-4xl text-white tracking-tight mb-3">
          {t?.title}
        </h3>
        <p className="font-serif text-zinc-400 text-sm md:text-base leading-relaxed">
          {t?.subtitle}
        </p>
      </div>

      {/* Grid Kartu Skill */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {skillCategories.map((category, i) => (
          <motion.div
            key={category.title}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, delay: (i % 3) * 0.1 }}
            className="group relative rounded-[20px] bg-[#111111] border border-white/10 p-7 hover:border-white/25 transition-all duration-500"
            data-hover="true"
          >
            <div className="flex items-center gap-3.5 mb-6 pb-4 border-b border-white/10">
              <div className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white group-hover:bg-white group-hover:text-black transition-all duration-300">
                {category.icon}
              </div>
              <h5 className="font-serif text-xl text-white tracking-tight">
                {category.title}
              </h5>
            </div>

            <div className="flex flex-wrap gap-2">
              {category.skills.map((skill) => (
                <span
                  key={skill}
                  className="font-serif px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/10 text-xs text-zinc-300 group-hover:border-white/20 group-hover:text-white transition-colors"
                >
                  {skill}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>

      <hr className="mt-24 border-0 border-t border-white/10 w-full" />
    </section>
  );
}

export { TechnicalStack as Stack };