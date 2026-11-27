import { motion, type Variants } from 'motion/react'
import { ArrowUpRight, Box, Cpu, Layers, type LucideIcon } from 'lucide-react'
import { SectionContainer } from '../components/SectionContainer'
import { SectionHeading } from '../components/SectionHeading'
import { SECTION_IDS } from '../data/navigation'
import type { SectionId } from '../data/types'

// ─── Types ────────────────────────────────────────────────────────────────────

interface ProjectItem {
  id: string
  number: string
  title: string
  subtitle?: string
  description: string
  tags: readonly string[]
  icon: LucideIcon
  repoUrl?: string
  liveUrl?: string
  featured?: boolean
}

export interface ProjectsProps {
  id?: SectionId
  className?: string
}

// ─── Data ─────────────────────────────────────────────────────────────────────

const PROJECTS: readonly ProjectItem[] = [
  {
    id: 'creditdna',
    number: '01',
    title: 'CreditDNA',
    subtitle: 'Alternative MSME Credit Intelligence',
    description:
      'Developed a FastAPI-based AI-driven credit assessment system that evaluates MSMEs using alternative financial and operational indicators to generate transparent credit resilience scores and loan recommendations.',
    tags: ['Python', 'FastAPI', 'Machine Learning', 'Ollama', 'Qwen2.5', 'REST APIs'],
    icon: Cpu,
    featured: true,
  },
  {
    id: 'procureai',
    number: '02',
    title: 'ProcureAI',
    subtitle: 'AI-Powered Procurement Intelligence',
    description:
      'Developed an AI-driven procurement platform that extracts and analyzes vendor quotations, detects anomalies, compares vendors and generates explainable procurement recommendations.',
    tags: ['React', 'TypeScript', 'FastAPI', 'Python', 'Firebase', 'Machine Learning'],
    icon: Layers,
    featured: true,
  },
  {
    id: 'meeting-point',
    number: '03',
    title: 'Optimal Meeting Point Finder',
    description:
      'A web application that allows users to enter locations and find a midpoint for meeting up with friends.',
    tags: ['Web Development', 'JavaScript', 'Maps / Location'],
    icon: Box,
  },
] as const

// ─── Animation variants ───────────────────────────────────────────────────────

const gridVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1, delayChildren: 0.05 } },
}

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.52, ease: [0.22, 1, 0.36, 1] },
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

function LinkChip({
  href,
  children,
}: {
  href: string
  children: React.ReactNode
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer noopener"
      className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.1] bg-white/[0.03] px-3.5 py-1.5 text-xs font-medium text-zinc-300 transition-colors hover:border-[#7895ff]/40 hover:text-[#f5f5f5]"
    >
      {children}
      <ArrowUpRight className="h-3 w-3" />
    </a>
  )
}

function ProjectCard({ project }: { project: ProjectItem }) {
  const Icon = project.icon
  const isFeatured = project.featured === true

  return (
    <motion.article
      variants={cardVariants}
      whileHover={{ y: -3, transition: { duration: 0.2, ease: 'easeOut' } }}
      className={[
        'group relative flex flex-col rounded-2xl border bg-[#111114] p-7 transition-colors sm:p-8',
        isFeatured
          ? 'border-white/[0.09] hover:border-[#7895ff]/35'
          : 'border-white/[0.07] hover:border-[#7895ff]/25',
      ].join(' ')}
    >
      {/* Top-left accent edge on hover */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-0 h-16 w-px rounded-tl-2xl bg-gradient-to-b from-[#7895ff]/55 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      />

      {/* Featured subtle top glow */}
      {isFeatured && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-px rounded-t-2xl bg-gradient-to-r from-transparent via-[#7895ff]/30 to-transparent"
        />
      )}

      {/* Card header: number + icon */}
      <div className="mb-6 flex items-start justify-between gap-4">
        <span className="font-mono text-3xl font-bold leading-none text-white/[0.06] select-none group-hover:text-[#7895ff]/15 transition-colors duration-300">
          {project.number}
        </span>
        <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#7895ff]/20 bg-[#7895ff]/[0.08] text-[#7895ff] transition-colors group-hover:border-[#7895ff]/40 group-hover:bg-[#7895ff]/[0.14]">
          <Icon className="h-4 w-4" />
        </span>
      </div>

      {/* Title + subtitle */}
      <div className="mb-4">
        <h3 className="text-lg font-semibold text-[#f5f5f5] sm:text-xl">
          {project.title}
        </h3>
        {project.subtitle && (
          <p className="mt-1 text-xs font-medium tracking-wide text-[#7895ff]">
            {project.subtitle}
          </p>
        )}
      </div>

      {/* Description */}
      <p className="mb-6 grow text-sm leading-relaxed text-zinc-400">
        {project.description}
      </p>

      {/* Divider */}
      <span
        aria-hidden="true"
        className="mb-5 block h-px w-full bg-white/[0.05] transition-colors group-hover:bg-[#7895ff]/10"
      />

      {/* Footer: tags + links */}
      <div className="flex flex-col gap-4">
        <ul className="flex flex-wrap gap-1.5">
          {project.tags.map((tag) => (
            <li key={tag}>
              <TechTag label={tag} />
            </li>
          ))}
        </ul>

        {(project.repoUrl || project.liveUrl) && (
          <div className="flex flex-wrap gap-2">
            {project.repoUrl && (
              <LinkChip href={project.repoUrl}>GitHub</LinkChip>
            )}
            {project.liveUrl && (
              <LinkChip href={project.liveUrl}>Live Demo</LinkChip>
            )}
          </div>
        )}
      </div>
    </motion.article>
  )
}

// ─── Section ──────────────────────────────────────────────────────────────────

/**
 * Selected Projects section with numbered premium dark cards,
 * featured glow treatment and Motion hover-lift animations.
 */
export function Projects({
  id = SECTION_IDS.projects,
  className = '',
}: ProjectsProps) {
  return (
    <SectionContainer id={id} ariaLabel="Selected projects" className={className}>
      <SectionHeading
        id={`${id}-heading`}
        eyebrow="Selected Projects"
        title="Things I've built."
        description="Projects that reflect my interest in building intelligent applications, solving real-world problems and exploring modern technologies."
      />

      <motion.div
        variants={gridVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.08 }}
        className="mt-12 grid gap-5 md:grid-cols-2"
      >
        {PROJECTS.map((project, index) => {
          // Last project (03) spans full width if total is odd
          const isLastOdd =
            PROJECTS.length % 2 !== 0 && index === PROJECTS.length - 1

          return (
            <div key={project.id} className={isLastOdd ? 'md:col-span-2 md:max-w-[calc(50%-0.625rem)]' : ''}>
              <ProjectCard project={project} />
            </div>
          )
        })}
      </motion.div>
    </SectionContainer>
  )
}
