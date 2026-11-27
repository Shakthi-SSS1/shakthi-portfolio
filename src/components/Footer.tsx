import { ArrowUp, Briefcase, Code2 } from 'lucide-react'
import { NAV_ITEMS, SECTION_IDS } from '../data/navigation'

const GITHUB_URL = 'https://github.com/Shakthi-SSS1'
const LINKEDIN_URL = 'https://www.linkedin.com/in/shakthi-sundar/'

export interface FooterProps {
  className?: string
}

/**
 * Site footer with branding, quick navigation, social links and dynamic copyright.
 */
export function Footer({ className = '' }: FooterProps) {
  const year = new Date().getFullYear()

  return (
    <footer
      className={[
        'border-t border-white/[0.06] bg-[#09090b]',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      {/* Main footer row */}
      <div className="mx-auto w-full max-w-6xl px-6 sm:px-8">
        <div className="grid gap-8 py-12 sm:grid-cols-[1fr_auto] sm:items-start">
          {/* ── Brand column ── */}
          <div className="flex flex-col gap-3 max-w-xs">
            <a
              href={`#${SECTION_IDS.hero}`}
              className="inline-flex items-center gap-2.5 text-sm font-semibold tracking-tight text-[#f5f5f5] transition-colors hover:text-[#7895ff] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#7895ff]"
            >
              <span
                className="h-2 w-2 rounded-full bg-[#7895ff] shadow-[0_0_10px_rgba(120,149,255,0.7)]"
                aria-hidden="true"
              />
              S. Shakthi
            </a>
            <p className="text-xs leading-relaxed text-zinc-500">
              Software Developer | AI &amp; Cloud Enthusiast
            </p>
            {/* Social links */}
            <div className="mt-1 flex items-center gap-3">
              <a
                href={LINKEDIN_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/[0.08] text-zinc-400 transition-colors hover:border-[#7895ff]/40 hover:text-[#7895ff] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7895ff]"
              >
                <Briefcase className="h-3.5 w-3.5" />
              </a>
              <a
                href={GITHUB_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/[0.08] text-zinc-400 transition-colors hover:border-[#7895ff]/40 hover:text-[#7895ff] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7895ff]"
              >
                <Code2 className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          {/* ── Quick nav column ── */}
          <nav aria-label="Footer navigation">
            <p className="mb-3 text-xs font-semibold tracking-[0.14em] text-zinc-500 uppercase">
              Navigation
            </p>
            <ul className="flex flex-col gap-2">
              {NAV_ITEMS.map((item) => (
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
          </nav>
        </div>

        {/* ── Bottom bar ── */}
        <div className="flex flex-col items-start justify-between gap-3 border-t border-white/[0.05] py-5 sm:flex-row sm:items-center">
          <p className="text-xs text-zinc-600">
            &copy; {year} S. Shakthi. All rights reserved.
          </p>
          <a
            href={`#${SECTION_IDS.hero}`}
            aria-label="Back to top"
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/[0.08] text-zinc-500 transition-colors hover:border-[#7895ff]/40 hover:text-[#7895ff] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7895ff]"
          >
            <ArrowUp className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </footer>
  )
}
