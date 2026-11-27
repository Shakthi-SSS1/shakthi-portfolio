import type { ReactNode } from 'react'
import { motion } from 'motion/react'
import type { SectionId } from '../data/types'

export interface SectionContainerProps {
  id: SectionId
  ariaLabel?: string
  children?: ReactNode
  className?: string
  innerClassName?: string
  bordered?: boolean
}

/**
 * Shared layout and scroll-reveal wrapper for portfolio sections.
 */
export function SectionContainer({
  id,
  ariaLabel,
  children,
  className = '',
  innerClassName = '',
  bordered = true,
}: SectionContainerProps) {
  return (
    <motion.section
      id={id}
      aria-label={ariaLabel}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className={[
        'scroll-mt-20 py-20 sm:py-28',
        bordered ? 'border-t border-white/[0.06]' : '',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      <div
        className={['mx-auto w-full max-w-6xl px-6 sm:px-8', innerClassName]
          .filter(Boolean)
          .join(' ')}
      >
        {children}
      </div>
    </motion.section>
  )
}
