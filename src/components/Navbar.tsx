import { useState, type ReactNode } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Menu, X } from 'lucide-react'
import { NAV_ITEMS, SECTION_IDS } from '../data/navigation'
import type { ActionLink, NavItem } from '../data/types'

export interface NavbarProps {
  brand?: ReactNode
  brandHref?: string
  items?: readonly NavItem[]
  action?: ActionLink
  className?: string
}

/**
 * Sticky top navigation bar with responsive mobile drawer.
 */
export function Navbar({
  brand,
  brandHref = `#${SECTION_IDS.hero}`,
  items = NAV_ITEMS,
  action,
  className = '',
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false)

  const closeMenu = () => setMobileOpen(false)

  return (
    <header
      className={[
        'sticky top-0 z-50 w-full border-b border-white/[0.06] bg-[#09090b]/80 backdrop-blur-md',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6 sm:px-8"
      >
        <a
          href={brandHref}
          onClick={closeMenu}
          className="inline-flex items-center gap-2.5 text-sm font-medium tracking-tight text-[#f5f5f5] transition-colors hover:text-[#7895ff] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#7895ff]"
        >
          <span
            className="h-2 w-2 rounded-full bg-[#7895ff] shadow-[0_0_12px_rgba(120,149,255,0.75)]"
            aria-hidden="true"
          />
          {brand}
        </a>

        <div className="hidden items-center gap-7 md:flex">
          <ul className="flex items-center gap-6">
            {items.map((item) => (
              <li key={item.id}>
                <a
                  href={item.href}
                  className="text-sm text-zinc-400 transition-colors hover:text-[#f5f5f5] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#7895ff]"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          {action ? (
            <a
              href={action.href}
              target={action.external ? '_blank' : undefined}
              rel={action.external ? 'noreferrer noopener' : undefined}
              className="rounded-full border border-[#7895ff]/40 bg-[#7895ff]/10 px-4 py-1.5 text-xs font-medium text-[#f5f5f5] transition-colors hover:border-[#7895ff] hover:bg-[#7895ff]/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7895ff]"
            >
              {action.label}
            </a>
          ) : null}
        </div>

        <button
          type="button"
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.08] text-zinc-300 transition-colors hover:border-white/20 hover:text-[#f5f5f5] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7895ff] md:hidden"
        >
          {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </nav>

      <AnimatePresence>
        {mobileOpen ? (
          <motion.div
            id="mobile-navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="overflow-hidden border-t border-white/[0.06] bg-[#09090b]/95 md:hidden"
          >
            <div className="mx-auto flex max-w-6xl flex-col gap-1 px-6 py-4 sm:px-8">
              {items.map((item) => (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={closeMenu}
                  className="rounded-lg px-3 py-2 text-sm text-zinc-400 transition-colors hover:bg-white/[0.04] hover:text-[#f5f5f5]"
                >
                  {item.label}
                </a>
              ))}

              {action ? (
                <a
                  href={action.href}
                  target={action.external ? '_blank' : undefined}
                  rel={action.external ? 'noreferrer noopener' : undefined}
                  onClick={closeMenu}
                  className="mt-2 inline-flex items-center justify-center rounded-lg border border-[#7895ff]/40 bg-[#7895ff]/10 px-4 py-2 text-sm font-medium text-[#f5f5f5] transition-colors hover:border-[#7895ff] hover:bg-[#7895ff]/20"
                >
                  {action.label}
                </a>
              ) : null}
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  )
}
