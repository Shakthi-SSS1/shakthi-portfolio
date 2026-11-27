import { motion, type Variants } from 'motion/react'
import {
  Award,
  GraduationCap,
  Medal,
  ShieldCheck,
  Trophy,
  Users,
  Zap,
} from 'lucide-react'
import { SectionContainer } from '../components/SectionContainer'
import { SectionHeading } from '../components/SectionHeading'
import { SECTION_IDS } from '../data/navigation'
import type { SectionId } from '../data/types'

// ─── Types ────────────────────────────────────────────────────────────────────

interface CertificationItem {
  id: string
  title: string
  status: string
  /** 'active' = earned, 'pursuing' = in-progress */
  variant: 'active' | 'pursuing'
}

interface CompetitionItem {
  id: string
  event: string
  achievement: string
  institution: string
  rank: 1 | 2 | 3
}

export interface AchievementsProps {
  id?: SectionId
  className?: string
}

// ─── Data ─────────────────────────────────────────────────────────────────────

const CERTIFICATIONS: readonly CertificationItem[] = [
  {
    id: 'az900',
    title: 'Microsoft Azure Fundamentals (AZ-900)',
    status: 'Certified',
    variant: 'active',
  },
  {
    id: 'nptel-ds',
    title: 'NPTEL Data Science for Engineers',
    status: 'Elite Class',
    variant: 'active',
  },
  {
    id: 'ccna',
    title: 'Cisco Certified Network Associate (CCNA)',
    status: 'Currently Pursuing',
    variant: 'pursuing',
  },
] as const

const COMPETITIONS: readonly CompetitionItem[] = [
  {
    id: 'trident-quiz',
    event: 'Trident 2K26',
    achievement: '1st Place — Technical Quiz',
    institution: 'Velammal Institute of Technology',
    rank: 1,
  },
  {
    id: 'gencodare-hackathon',
    event: "Gencodare '26",
    achievement: '2nd Place — 24-hour State-Level Hackathon',
    institution: 'Agni College of Technology',
    rank: 2,
  },
  {
    id: 'trident-paper',
    event: 'Trident 2K26',
    achievement: '2nd Place — Paper Presentation',
    institution: 'Velammal Institute of Technology',
    rank: 2,
  },
] as const

// ─── Animation variants ───────────────────────────────────────────────────────

const sectionStagger: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.09, delayChildren: 0.04 } },
}

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 14 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.48, ease: [0.22, 1, 0.36, 1] },
  },
}

// ─── Shared helpers ───────────────────────────────────────────────────────────

function SubsectionLabel({
  icon,
  children,
}: {
  icon: React.ReactNode
  children: React.ReactNode
}) {
  return (
    <div className="mb-5 flex items-center gap-2.5">
      <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-[#7895ff]/25 bg-[#7895ff]/10 text-[#7895ff]">
        {icon}
      </span>
      <span className="text-xs font-semibold tracking-[0.18em] text-[#7895ff] uppercase">
        {children}
      </span>
    </div>
  )
}

// ─── Certification card ───────────────────────────────────────────────────────

function CertCard({ item }: { item: CertificationItem }) {
  const isPursuing = item.variant === 'pursuing'

  return (
    <motion.div
      variants={fadeUp}
      className="group flex items-start gap-4 rounded-2xl border border-white/[0.07] bg-[#111114] p-5 transition-colors hover:border-[#7895ff]/30"
    >
      {/* Icon */}
      <span
        className={[
          'mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border transition-colors',
          isPursuing
            ? 'border-zinc-700/60 bg-white/[0.03] text-zinc-400 group-hover:border-zinc-600'
            : 'border-[#7895ff]/20 bg-[#7895ff]/[0.08] text-[#7895ff] group-hover:border-[#7895ff]/40 group-hover:bg-[#7895ff]/[0.14]',
        ].join(' ')}
      >
        {isPursuing ? (
          <Zap className="h-4 w-4" />
        ) : (
          <ShieldCheck className="h-4 w-4" />
        )}
      </span>

      {/* Text */}
      <div className="flex flex-col gap-1">
        <p className="text-sm font-medium leading-snug text-[#f5f5f5]">{item.title}</p>
        <span
          className={[
            'inline-flex w-fit items-center rounded-full px-2.5 py-0.5 text-xs font-medium',
            isPursuing
              ? 'border border-zinc-700/50 bg-white/[0.03] text-zinc-400'
              : 'border border-[#7895ff]/25 bg-[#7895ff]/10 text-[#7895ff]',
          ].join(' ')}
        >
          {item.status}
        </span>
      </div>
    </motion.div>
  )
}

// ─── Competition card ─────────────────────────────────────────────────────────

const RANK_CONFIG = {
  1: {
    icon: <Trophy className="h-4 w-4" />,
    badgeClasses:
      'border-amber-500/30 bg-amber-500/10 text-amber-400',
    iconClasses:
      'border-amber-500/25 bg-amber-500/[0.08] text-amber-400 group-hover:border-amber-500/50 group-hover:bg-amber-500/[0.15]',
  },
  2: {
    icon: <Medal className="h-4 w-4" />,
    badgeClasses:
      'border-zinc-400/30 bg-zinc-400/10 text-zinc-300',
    iconClasses:
      'border-zinc-400/20 bg-zinc-400/[0.06] text-zinc-300 group-hover:border-zinc-400/40 group-hover:bg-zinc-400/[0.12]',
  },
  3: {
    icon: <Award className="h-4 w-4" />,
    badgeClasses:
      'border-orange-700/30 bg-orange-700/10 text-orange-400',
    iconClasses:
      'border-orange-700/20 bg-orange-700/[0.06] text-orange-400 group-hover:border-orange-700/40',
  },
} as const satisfies Record<1 | 2 | 3, { icon: React.ReactNode; badgeClasses: string; iconClasses: string }>

function CompCard({ item }: { item: CompetitionItem }) {
  const cfg = RANK_CONFIG[item.rank]

  return (
    <motion.div
      variants={fadeUp}
      className="group relative flex flex-col gap-4 rounded-2xl border border-white/[0.07] bg-[#111114] p-6 transition-colors hover:border-[#7895ff]/25"
    >
      {/* Top hover edge */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-0 h-12 w-px rounded-tl-2xl bg-gradient-to-b from-[#7895ff]/50 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      />

      {/* Header */}
      <div className="flex items-start justify-between gap-3">
        <span
          className={[
            'inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border transition-colors',
            cfg.iconClasses,
          ].join(' ')}
        >
          {cfg.icon}
        </span>
        <span
          className={[
            'inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold',
            cfg.badgeClasses,
          ].join(' ')}
        >
          {item.rank === 1 ? '1st Place' : item.rank === 2 ? '2nd Place' : '3rd Place'}
        </span>
      </div>

      {/* Content */}
      <div className="flex flex-col gap-1">
        <h4 className="text-sm font-semibold text-[#f5f5f5]">{item.event}</h4>
        <p className="text-xs font-medium text-zinc-300">{item.achievement.replace(/^\d+\w+ Place — /, '')}</p>
        <p className="text-xs text-zinc-500">{item.institution}</p>
      </div>
    </motion.div>
  )
}

// ─── Leadership block ─────────────────────────────────────────────────────────

function LeadershipBlock() {
  return (
    <motion.div
      variants={fadeUp}
      className="group relative overflow-hidden rounded-2xl border border-[#7895ff]/20 bg-[#111114] p-7 transition-colors hover:border-[#7895ff]/40 sm:p-8"
    >
      {/* Subtle radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-[radial-gradient(circle,rgba(120,149,255,0.08),transparent_70%)]"
      />

      <div className="relative flex flex-col gap-5 sm:flex-row sm:items-start sm:gap-8">
        {/* Icon */}
        <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-[#7895ff]/30 bg-[#7895ff]/[0.1] text-[#7895ff] transition-colors group-hover:border-[#7895ff]/50 group-hover:bg-[#7895ff]/[0.17]">
          <Users className="h-5 w-5" />
        </span>

        {/* Text */}
        <div className="flex flex-col gap-2">
          <div>
            <span className="text-xs font-semibold tracking-[0.14em] text-[#7895ff] uppercase">
              Leadership
            </span>
            <h4 className="mt-1 text-base font-semibold text-[#f5f5f5] sm:text-lg">
              President — Adyant Coding Club
            </h4>
          </div>
          <p className="text-sm leading-relaxed text-zinc-400">
            Leading student-driven technical initiatives, coordinating coding club activities
            and encouraging collaborative learning and technical participation.
          </p>
        </div>
      </div>
    </motion.div>
  )
}

// ─── Section ──────────────────────────────────────────────────────────────────

/**
 * Achievements & Certifications section with three visually distinct subsections:
 * credentials, competition placements, and leadership.
 */
export function Achievements({
  id = SECTION_IDS.achievements,
  className = '',
}: AchievementsProps) {
  return (
    <SectionContainer id={id} ariaLabel="Achievements and certifications" className={className}>
      <SectionHeading
        id={`${id}-heading`}
        eyebrow="Recognition & Learning"
        title="Milestones along the way."
        description="Recognizing the achievements, certifications and experiences that continue to shape my engineering journey."
      />

      <motion.div
        variants={sectionStagger}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.08 }}
        className="mt-12 flex flex-col gap-10"
      >
        {/* ── Certifications ── */}
        <div>
          <SubsectionLabel icon={<GraduationCap className="h-3.5 w-3.5" />}>
            Certifications & Learning
          </SubsectionLabel>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {CERTIFICATIONS.map((item) => (
              <CertCard key={item.id} item={item} />
            ))}
          </div>
        </div>

        {/* Divider */}
        <span aria-hidden="true" className="block h-px w-full bg-white/[0.05]" />

        {/* ── Competitions ── */}
        <div>
          <SubsectionLabel icon={<Trophy className="h-3.5 w-3.5" />}>
            Competition Achievements
          </SubsectionLabel>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {COMPETITIONS.map((item) => (
              <CompCard key={item.id} item={item} />
            ))}
          </div>
        </div>

        {/* Divider */}
        <span aria-hidden="true" className="block h-px w-full bg-white/[0.05]" />

        {/* ── Leadership ── */}
        <div>
          <SubsectionLabel icon={<Users className="h-3.5 w-3.5" />}>
            Leadership
          </SubsectionLabel>
          <LeadershipBlock />
        </div>
      </motion.div>
    </SectionContainer>
  )
}
