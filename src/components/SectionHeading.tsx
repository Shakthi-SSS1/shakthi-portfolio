import { motion } from 'motion/react'

export interface SectionHeadingProps {
  id?: string
  eyebrow?: string
  title: string
  description?: string
  align?: 'left' | 'center'
  className?: string
}

/**
 * Reusable section header with optional eyebrow label, title, and subtitle.
 */
export function SectionHeading({
  id,
  eyebrow,
  title,
  description,
  align = 'left',
  className = '',
}: SectionHeadingProps) {
  const alignmentClasses =
    align === 'center' ? 'mx-auto text-center items-center' : 'text-left items-start'

  return (
    <motion.header
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className={[
        'flex max-w-2xl flex-col gap-3',
        alignmentClasses,
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      {eyebrow ? (
        <span className="inline-flex items-center gap-2 text-xs font-medium tracking-[0.2em] text-[#7895ff] uppercase">
          <span className="h-px w-5 bg-[#7895ff]/60" aria-hidden="true" />
          {eyebrow}
        </span>
      ) : null}

      <h2
        id={id}
        className="text-2xl font-semibold tracking-tight text-[#f5f5f5] sm:text-3xl"
      >
        {title}
      </h2>

      {description ? (
        <p className="text-sm leading-relaxed text-zinc-400 sm:text-base">
          {description}
        </p>
      ) : null}
    </motion.header>
  )
}
