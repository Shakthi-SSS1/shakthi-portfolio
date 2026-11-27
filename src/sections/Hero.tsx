import type { MouseEvent, ReactNode } from 'react'
import { motion, type Variants } from 'motion/react'
import {
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  Code2,
  Download,
  type LucideIcon,
} from 'lucide-react'
import { SECTION_IDS } from '../data/navigation'
import type { ActionLink, SectionId } from '../data/types'

export type HeroSocialPlatform = 'github' | 'linkedin'

export interface HeroAction extends ActionLink {
  download?: string
  isPlaceholder?: boolean
  placeholderNote?: string
}

export interface HeroSocialLink {
  id: string
  platform: HeroSocialPlatform
  label: string
  href: string
  isPlaceholder?: boolean
  placeholderNote?: string
}

export interface HeroProps {
  id?: SectionId
  name?: string
  role?: string
  description?: string
  primaryAction?: HeroAction
  secondaryAction?: HeroAction
  socialLinks?: readonly HeroSocialLink[]
  children?: ReactNode
  className?: string
}

const DEFAULT_PRIMARY_ACTION: HeroAction = {
  label: 'Explore My Work',
  href: `#${SECTION_IDS.projects}`,
}

const DEFAULT_SECONDARY_ACTION: HeroAction = {
  label: 'Download Resume',
  href: '/resume.pdf',
  download: 'Shakthi_Resume.pdf',
}

const DEFAULT_SOCIAL_LINKS: readonly HeroSocialLink[] = [
  {
    id: 'github',
    platform: 'github',
    label: 'GitHub',
    href: 'https://github.com/Shakthi-SSS1',
  },
  {
    id: 'linkedin',
    platform: 'linkedin',
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/shakthi-sundar/',
  },
]

const SOCIAL_ICON_MAP: Record<HeroSocialPlatform, LucideIcon> = {
  github: Code2,
  linkedin: Briefcase,
}

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.05,
    },
  },
}

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.55,
      ease: [0.22, 1, 0.36, 1],
    },
  },
}

function handlePlaceholderClick(
  event: MouseEvent<HTMLAnchorElement>,
  isPlaceholder?: boolean,
) {
  if (isPlaceholder) {
    event.preventDefault()
  }
}

/**
 * Primary Hero section featuring bold dark typography, subtle Motion ambient
 * background effects, primary CTAs, and social links.
 */
export function Hero({
  id = SECTION_IDS.hero,
  name = 'S. SHAKTHI',
  role = 'Software Developer | AI & Cloud Enthusiast',
  description = 'I enjoy building intelligent applications, scalable backend systems and practical software solutions using modern technologies.',
  primaryAction = DEFAULT_PRIMARY_ACTION,
  secondaryAction = DEFAULT_SECONDARY_ACTION,
  socialLinks = DEFAULT_SOCIAL_LINKS,
  children,
  className = '',
}: HeroProps) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className={[
        'relative flex min-h-[calc(100vh-4rem)] items-center overflow-hidden bg-[#09090b] py-24 sm:py-32 lg:py-36',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      {/* Subtle architectural grid overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(to_right,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:4.5rem_4.5rem] [mask-image:radial-gradient(ellipse_75%_65%_at_50%_40%,#000_35%,transparent_100%)]"
      />

      {/* Animated ambient accent glows */}
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0.14, scale: 0.96 }}
        animate={{
          opacity: [0.14, 0.24, 0.14],
          scale: [0.96, 1.05, 0.96],
        }}
        transition={{
          duration: 9,
          repeat: Number.POSITIVE_INFINITY,
          ease: 'easeInOut',
        }}
        className="pointer-events-none absolute -top-28 left-1/2 -z-10 h-[28rem] w-[46rem] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(120,149,255,0.22),transparent_68%)] blur-3xl"
      />

      <motion.div
        aria-hidden="true"
        animate={{
          x: [0, 24, 0],
          y: [0, -18, 0],
          opacity: [0.08, 0.14, 0.08],
        }}
        transition={{
          duration: 12,
          repeat: Number.POSITIVE_INFINITY,
          ease: 'easeInOut',
        }}
        className="pointer-events-none absolute right-[8%] bottom-[12%] -z-10 h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(120,149,255,0.18),transparent_70%)] blur-3xl"
      />

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="mx-auto flex w-full max-w-6xl flex-col items-center px-6 text-center sm:px-8"
      >

        <motion.h1
          id={`${id}-heading`}
          variants={itemVariants}
          className="max-w-4xl text-5xl font-bold tracking-tight text-[#f5f5f5] sm:text-6xl md:text-7xl lg:text-[5rem] lg:leading-[1.04]"
        >
          {name}
        </motion.h1>

        <motion.p
          variants={itemVariants}
          className="mt-4 max-w-3xl text-lg font-medium tracking-tight text-zinc-200 sm:text-2xl md:text-[1.65rem]"
        >
          {role}
        </motion.p>

        <motion.p
          variants={itemVariants}
          className="mt-6 max-w-2xl text-base leading-relaxed text-zinc-400 sm:text-lg"
        >
          {description}
        </motion.p>

        <motion.div
          variants={itemVariants}
          className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
        >
          {primaryAction ? (
            <a
              href={primaryAction.href}
              target={primaryAction.external ? '_blank' : undefined}
              rel={primaryAction.external ? 'noreferrer noopener' : undefined}
              aria-disabled={primaryAction.isPlaceholder || undefined}
              data-placeholder={primaryAction.isPlaceholder ? 'true' : undefined}
              title={primaryAction.placeholderNote}
              onClick={(event) =>
                handlePlaceholderClick(event, primaryAction.isPlaceholder)
              }
              className="group inline-flex items-center gap-2.5 rounded-full bg-[#7895ff] px-6 py-3 text-sm font-semibold text-[#09090b] shadow-[0_0_28px_rgba(120,149,255,0.28)] transition-all hover:bg-[#8aa4ff] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7895ff]"
            >
              <span>{primaryAction.label}</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
            </a>
          ) : null}

          {secondaryAction ? (
            <a
              href={secondaryAction.href}
              download={secondaryAction.download}
              target={secondaryAction.external ? '_blank' : undefined}
              rel={secondaryAction.external ? 'noopener noreferrer' : undefined}
              aria-disabled={secondaryAction.isPlaceholder || undefined}
              data-placeholder={secondaryAction.isPlaceholder ? 'true' : undefined}
              title={secondaryAction.placeholderNote}
              onClick={(event) =>
                handlePlaceholderClick(event, secondaryAction.isPlaceholder)
              }
              className="group inline-flex items-center gap-2.5 rounded-full border border-white/[0.12] bg-white/[0.03] px-6 py-3 text-sm font-medium text-[#f5f5f5] transition-colors hover:border-[#7895ff]/50 hover:bg-white/[0.06] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7895ff]"
            >
              <Download className="h-4 w-4 text-[#7895ff] transition-transform duration-200 group-hover:-translate-y-0.5" />
              <span>{secondaryAction.label}</span>
            </a>
          ) : null}
        </motion.div>

        {socialLinks.length > 0 ? (
          <motion.div
            variants={itemVariants}
            className="mt-12 flex flex-col items-center justify-center gap-3 border-t border-white/[0.08] px-4 pt-8 sm:flex-row sm:px-8"
          >
            <span className="text-xs font-medium tracking-widest text-zinc-500 uppercase sm:mr-1">
              Connect
            </span>
            <ul className="flex flex-wrap items-center justify-center gap-3">
              {socialLinks.map((social) => {
                const Icon = SOCIAL_ICON_MAP[social.platform]
                const isExternal =
                  !social.isPlaceholder && social.href.startsWith('http')

                return (
                  <li key={social.id}>
                    <a
                      href={social.href}
                      target={isExternal ? '_blank' : undefined}
                      rel={isExternal ? 'noopener noreferrer' : undefined}
                      aria-disabled={social.isPlaceholder || undefined}
                      data-placeholder={social.isPlaceholder ? 'true' : undefined}
                      title={social.placeholderNote}
                      onClick={(event) =>
                        handlePlaceholderClick(event, social.isPlaceholder)
                      }
                      className="group inline-flex items-center gap-2 rounded-full border border-white/[0.08] bg-[#111114] px-4 py-2 text-xs font-medium text-zinc-300 transition-colors hover:border-[#7895ff]/45 hover:text-[#f5f5f5] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7895ff]"
                    >
                      <Icon className="h-3.5 w-3.5 text-[#7895ff]" />
                      <span>{social.label}</span>
                      <ArrowUpRight className="h-3 w-3 text-zinc-500 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#7895ff]" />
                    </a>
                  </li>
                )
              })}
            </ul>
          </motion.div>
        ) : null}

        {children}
      </motion.div>
    </section>
  )
}
