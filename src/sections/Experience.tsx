import { motion, type Variants } from 'motion/react'
import {
  Briefcase,
  Building2,
  Calendar,
  CircleDot,
} from 'lucide-react'
import { SectionContainer } from '../components/SectionContainer'
import { SectionHeading } from '../components/SectionHeading'
import { SECTION_IDS } from '../data/navigation'
import type { SectionId } from '../data/types'

// ─── Types ────────────────────────────────────────────────────────────────────

interface InternshipRole {
  id: string
  title: string
  period: string
  responsibilities: readonly string[]
  technologies: readonly string[]
}

interface EmployerGroup {
  id: string
  organization: string
  roles: readonly InternshipRole[]
}

export interface ExperienceProps {
  id?: SectionId
  className?: string
}

// ─── Data ─────────────────────────────────────────────────────────────────────

const EMPLOYERS: readonly EmployerGroup[] = [
  {
    id: 'anunta',
    organization: 'Anunta Technology Management Services Limited',
    roles: [
      {
        id: 'anunta-intern-1',
        title: 'Customer Portal Development',
        period: 'Jul 07, 2025 – Jul 25, 2025',
        responsibilities: [
          'Developed and configured components of a customer portal.',
          'Worked on VPN setup and host pool management.',
          'Designed user and departmental profiles to support secure, role-based access.',
        ],
        technologies: ['VPN', 'Host Pool Management', 'Role-Based Access Control'],
      },
      {
        id: 'anunta-intern-2',
        title: 'AI-Powered IT Incident Ticket Categorization',
        period: 'Jun 01, 2026 – Jun 22, 2026',
        responsibilities: [
          'Developed an AI-powered IT incident ticket categorization system.',
          'Worked with Python, LLMs, vLLM, Ollama and Azure OpenAI.',
          'Developed REST APIs using FastAPI.',
          'Worked on backend integration and testing.',
        ],
        technologies: [
          'Python',
          'vLLM',
          'Ollama',
          'Azure OpenAI',
          'FastAPI',
          'REST APIs',
        ],
      },
    ],
  },
] as const

// ─── Animation variants ───────────────────────────────────────────────────────

const containerVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08, delayChildren: 0.05 } },
}

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 14 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  },
}

const roleVariants: Variants = {
  hidden: { opacity: 0, x: -8 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.42, ease: [0.22, 1, 0.36, 1] },
  },
}

// ─── Sub-components ───────────────────────────────────────────────────────────

function TechTag({ label }: { label: string }) {
  return (
    <span className="inline-block rounded-lg border border-white/[0.07] bg-white/[0.03] px-3 py-1.5 text-xs font-medium text-zinc-300 transition-colors hover:border-[#7895ff]/35 hover:bg-[#7895ff]/[0.08] hover:text-[#f5f5f5]">
      {label}
    </span>
  )
}

function RoleEntry({ role, isLast }: { role: InternshipRole; isLast: boolean }) {
  return (
    <motion.div variants={roleVariants} className="relative flex gap-5">
      {/* Timeline spine + dot */}
      <div className="relative flex flex-col items-center">
        <span className="mt-1 h-2.5 w-2.5 shrink-0 rounded-full border-2 border-[#7895ff] bg-[#09090b] shadow-[0_0_8px_rgba(120,149,255,0.5)]" />
        {!isLast && (
          <span className="mt-1 w-px flex-1 bg-gradient-to-b from-[#7895ff]/30 to-transparent" />
        )}
      </div>

      {/* Role content */}
      <div className={['flex flex-col gap-4', isLast ? '' : 'pb-8'].filter(Boolean).join(' ')}>
        {/* Role header */}
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <h4 className="text-sm font-semibold text-[#f5f5f5] sm:text-base">
              {role.title}
            </h4>
            <span className="inline-flex items-center gap-1 text-xs text-zinc-500">
              <Calendar className="h-3 w-3 shrink-0" />
              {role.period}
            </span>
          </div>
        </div>

        {/* Responsibilities */}
        <ul className="flex flex-col gap-2.5">
          {role.responsibilities.map((point) => (
            <li key={point} className="flex items-start gap-2.5">
              <CircleDot
                className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#7895ff]/60"
                aria-hidden="true"
              />
              <span className="text-sm leading-relaxed text-zinc-400">{point}</span>
            </li>
          ))}
        </ul>

        {/* Tech tags */}
        <div className="flex flex-wrap gap-1.5">
          {role.technologies.map((tech) => (
            <TechTag key={tech} label={tech} />
          ))}
        </div>
      </div>
    </motion.div>
  )
}

function EmployerCard({ employer }: { employer: EmployerGroup }) {
  return (
    <motion.article
      variants={cardVariants}
      className="group relative rounded-2xl border border-white/[0.07] bg-[#111114] p-7 transition-colors hover:border-[#7895ff]/30 sm:p-8"
    >
      {/* Hover accent edge */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-0 h-14 w-px rounded-tl-2xl bg-gradient-to-b from-[#7895ff]/60 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      />

      {/* Company header */}
      <div className="mb-7 flex items-start gap-4">
        <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#7895ff]/20 bg-[#7895ff]/[0.08] text-[#7895ff] transition-colors group-hover:border-[#7895ff]/40 group-hover:bg-[#7895ff]/[0.14]">
          <Building2 className="h-4 w-4" />
        </span>
        <div>
          <div className="flex items-center gap-2">
            <Briefcase className="h-3.5 w-3.5 text-zinc-500" aria-hidden="true" />
            <span className="text-xs font-medium tracking-wide text-zinc-500 uppercase">
              Intern
            </span>
          </div>
          <h3 className="mt-0.5 text-base font-semibold text-[#f5f5f5] sm:text-lg">
            {employer.organization}
          </h3>
        </div>
      </div>

      {/* Divider */}
      <span
        aria-hidden="true"
        className="mb-7 block h-px w-full bg-white/[0.05] transition-colors group-hover:bg-[#7895ff]/10"
      />

      {/* Timeline of roles */}
      <div className="flex flex-col">
        {employer.roles.map((role, index) => (
          <RoleEntry
            key={role.id}
            role={role}
            isLast={index === employer.roles.length - 1}
          />
        ))}
      </div>
    </motion.article>
  )
}

// ─── Section ──────────────────────────────────────────────────────────────────

/**
 * Professional Experience section. Groups roles under their employer so
 * multiple internship periods at the same company appear as a single timeline.
 */
export function Experience({
  id = SECTION_IDS.experience,
  className = '',
}: ExperienceProps) {
  return (
    <SectionContainer id={id} ariaLabel="Professional experience" className={className}>
      <SectionHeading
        id={`${id}-heading`}
        eyebrow="Experience"
        title="Where I've worked and what I've built."
        description="Practical experience, technical exploration and continuous learning."
      />

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
        className="mt-12 flex flex-col gap-5"
      >
        {EMPLOYERS.map((employer) => (
          <EmployerCard key={employer.id} employer={employer} />
        ))}
      </motion.div>
    </SectionContainer>
  )
}
