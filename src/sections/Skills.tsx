import { motion, type Variants } from 'motion/react'
import {
  BrainCircuit,
  Cloud,
  Code2,
  Database,
  Server,
  Terminal,
  type LucideIcon,
} from 'lucide-react'
import { SectionContainer } from '../components/SectionContainer'
import { SectionHeading } from '../components/SectionHeading'
import { SECTION_IDS } from '../data/navigation'
import type { SectionId } from '../data/types'

// ─── Types ────────────────────────────────────────────────────────────────────

interface SkillGroup {
  id: string
  label: string
  icon: LucideIcon
  items: readonly string[]
}

export interface SkillsProps {
  id?: SectionId
  className?: string
}

// ─── Data ─────────────────────────────────────────────────────────────────────

const SKILL_GROUPS: readonly SkillGroup[] = [
  {
    id: 'languages',
    label: 'Programming Languages',
    icon: Code2,
    items: ['Python', 'Java', 'JavaScript', 'TypeScript'],
  },
  {
    id: 'frontend',
    label: 'Frontend Development',
    icon: Terminal,
    items: ['React', 'HTML', 'CSS', 'Tailwind CSS'],
  },
  {
    id: 'backend',
    label: 'Backend Development',
    icon: Server,
    items: ['FastAPI', 'REST APIs', 'Uvicorn'],
  },
  {
    id: 'cloud',
    label: 'Cloud & DevOps',
    icon: Cloud,
    items: ['Microsoft Azure', 'Docker', 'Git', 'GitHub'],
  },
  {
    id: 'ai',
    label: 'AI & Machine Learning',
    icon: BrainCircuit,
    items: ['Ollama', 'vLLM', 'LangChain', 'LangGraph', 'Scikit-learn', 'XGBoost'],
  },
  {
    id: 'databases',
    label: 'Databases',
    icon: Database,
    items: ['PostgreSQL', 'Firebase', 'Firestore', 'SQL'],
  },
] as const

// ─── Animation variants ───────────────────────────────────────────────────────

const gridVariants: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.07, delayChildren: 0.05 },
  },
}

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.48, ease: [0.22, 1, 0.36, 1] },
  },
}

// ─── Sub-component ────────────────────────────────────────────────────────────

function SkillCard({ group }: { group: SkillGroup }) {
  const Icon = group.icon

  return (
    <motion.div
      variants={cardVariants}
      whileHover={{ y: -2, transition: { duration: 0.2, ease: 'easeOut' } }}
      className="group flex flex-col gap-5 rounded-2xl border border-white/[0.07] bg-[#111114] p-6 transition-colors hover:border-[#7895ff]/30"
    >
      {/* Card header */}
      <div className="flex items-center gap-3">
        <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#7895ff]/20 bg-[#7895ff]/[0.08] text-[#7895ff] transition-colors group-hover:border-[#7895ff]/40 group-hover:bg-[#7895ff]/[0.14]">
          <Icon className="h-4 w-4" />
        </span>
        <h3 className="text-xs font-semibold tracking-[0.14em] text-zinc-300 uppercase">
          {group.label}
        </h3>
      </div>

      {/* Divider */}
      <span
        aria-hidden="true"
        className="block h-px w-full bg-white/[0.05] transition-colors group-hover:bg-[#7895ff]/15"
      />

      {/* Technology tags */}
      <ul className="flex flex-wrap gap-2">
        {group.items.map((item) => (
          <li key={item}>
            <span className="inline-block rounded-lg border border-white/[0.07] bg-white/[0.03] px-3 py-1.5 text-xs font-medium text-zinc-300 transition-colors hover:border-[#7895ff]/35 hover:bg-[#7895ff]/[0.08] hover:text-[#f5f5f5]">
              {item}
            </span>
          </li>
        ))}
      </ul>
    </motion.div>
  )
}

// ─── Section ──────────────────────────────────────────────────────────────────

/**
 * Technical Skills section with six categorised skill-group cards,
 * stagger entrance animations and hover lift effects.
 */
export function Skills({ id = SECTION_IDS.skills, className = '' }: SkillsProps) {
  return (
    <SectionContainer id={id} ariaLabel="Technical expertise" className={className}>
      <SectionHeading
        id={`${id}-heading`}
        eyebrow="Technical Expertise"
        title="Technologies I work with."
        description="A collection of technologies and tools I use to build applications, develop intelligent systems and solve engineering problems."
      />

      <motion.div
        variants={gridVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
        className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
      >
        {SKILL_GROUPS.map((group) => (
          <SkillCard key={group.id} group={group} />
        ))}
      </motion.div>
    </SectionContainer>
  )
}
