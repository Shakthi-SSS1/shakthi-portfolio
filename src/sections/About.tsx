import { motion, type Variants } from 'motion/react'
import { GraduationCap, Compass, Cpu } from 'lucide-react'
import { SectionContainer } from '../components/SectionContainer'
import { SectionHeading } from '../components/SectionHeading'
import { SECTION_IDS } from '../data/navigation'
import type { SectionId } from '../data/types'

export interface AboutProps {
  id?: SectionId
  className?: string
}

// ─── Static content ───────────────────────────────────────────────────────────

const INTRO_PARAGRAPHS = [
  "I'm a Computer Science and Engineering undergraduate passionate about software development, artificial intelligence and cloud computing.",
  'I enjoy exploring technologies, building practical applications and solving real-world problems through code.',
  'My experience includes developing AI-powered applications, backend systems and API-driven solutions. I enjoy working across different technologies and continuously improving my engineering skills.',
] as const

const AREAS_OF_INTEREST = [
  'Software Development',
  'Artificial Intelligence',
  'Cloud Computing',
  'Backend Engineering',
] as const

const TECHNOLOGIES = [
  'Python',
  'Java',
  'React',
  'TypeScript',
  'FastAPI',
  'Microsoft Azure',
  'SQL',
  'Docker',
] as const

// ─── Animation helpers ────────────────────────────────────────────────────────

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 14 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  },
}

const stagger: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.07, delayChildren: 0.1 } },
}

// ─── Sub-components ───────────────────────────────────────────────────────────

function CardLabel({ icon, children }: { icon: React.ReactNode; children: React.ReactNode }) {
  return (
    <div className="mb-4 flex items-center gap-2.5">
      <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-[#7895ff]/25 bg-[#7895ff]/10 text-[#7895ff]">
        {icon}
      </span>
      <span className="text-xs font-semibold tracking-[0.18em] text-[#7895ff] uppercase">
        {children}
      </span>
    </div>
  )
}

/**
 * About Me section with two-column desktop layout:
 * left = intro prose, right = education / interests / technologies cards.
 */
export function About({ id = SECTION_IDS.about, className = '' }: AboutProps) {
  return (
    <SectionContainer id={id} ariaLabel="About me" className={className}>
      {/* Section label + heading */}
      <SectionHeading
        id={`${id}-heading`}
        eyebrow="About Me"
        title="Turning ideas into practical software solutions."
      />

      {/* Two-column layout */}
      <div className="mt-12 grid gap-10 lg:grid-cols-2 lg:gap-16">
        {/* ── Left column: prose ── */}
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="flex flex-col gap-5"
        >
          {INTRO_PARAGRAPHS.map((para) => (
            <motion.p
              key={para}
              variants={fadeUp}
              className="text-base leading-relaxed text-zinc-400"
            >
              {para}
            </motion.p>
          ))}

          {/* Subtle accent rule */}
          <motion.span
            variants={fadeUp}
            aria-hidden="true"
            className="mt-2 block h-px w-16 bg-[#7895ff]/40"
          />
        </motion.div>

        {/* ── Right column: info cards ── */}
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="flex flex-col gap-5"
        >
          {/* Education card */}
          <motion.div
            variants={fadeUp}
            className="rounded-2xl border border-white/[0.07] bg-[#111114] p-6 transition-colors hover:border-[#7895ff]/30"
          >
            <CardLabel icon={<GraduationCap className="h-3.5 w-3.5" />}>
              Education
            </CardLabel>
            <p className="text-sm font-medium text-[#f5f5f5]">
              Computer Science and Engineering
            </p>
            <p className="mt-1 text-xs leading-relaxed text-zinc-500">
              Meenakshi Sundararajan Engineering College
            </p>
          </motion.div>

          {/* Areas of interest card */}
          <motion.div
            variants={fadeUp}
            className="rounded-2xl border border-white/[0.07] bg-[#111114] p-6 transition-colors hover:border-[#7895ff]/30"
          >
            <CardLabel icon={<Compass className="h-3.5 w-3.5" />}>
              Areas of Interest
            </CardLabel>
            <ul className="flex flex-wrap gap-2">
              {AREAS_OF_INTEREST.map((area) => (
                <li
                  key={area}
                  className="rounded-full border border-white/[0.08] bg-white/[0.03] px-3 py-1 text-xs font-medium text-zinc-300"
                >
                  {area}
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Technologies card */}
          <motion.div
            variants={fadeUp}
            className="rounded-2xl border border-white/[0.07] bg-[#111114] p-6 transition-colors hover:border-[#7895ff]/30"
          >
            <CardLabel icon={<Cpu className="h-3.5 w-3.5" />}>
              Technologies
            </CardLabel>
            <ul className="flex flex-wrap gap-2">
              {TECHNOLOGIES.map((tech) => (
                <li
                  key={tech}
                  className="rounded-full border border-[#7895ff]/20 bg-[#7895ff]/[0.07] px-3 py-1 text-xs font-medium text-[#7895ff]"
                >
                  {tech}
                </li>
              ))}
            </ul>
          </motion.div>
        </motion.div>
      </div>
    </SectionContainer>
  )
}
