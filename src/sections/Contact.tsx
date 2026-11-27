import { useState, type FormEvent, type ChangeEvent } from 'react'
import { motion, type Variants } from 'motion/react'
import {
  AtSign,
  Briefcase,
  Code2,
  Mail,
  MessageSquare,
  Phone,
  Send,
  User,
} from 'lucide-react'
import { SectionContainer } from '../components/SectionContainer'
import { SectionHeading } from '../components/SectionHeading'
import { SECTION_IDS } from '../data/navigation'
import type { SectionId } from '../data/types'

// ─── Types ────────────────────────────────────────────────────────────────────

interface ContactLink {
  id: string
  label: string
  value: string
  href: string
  icon: React.ReactNode
  isExternal?: boolean
  isPlaceholder?: boolean
}

interface FormState {
  name: string
  email: string
  subject: string
  message: string
}

type FormStatus = 'idle' | 'ready'

export interface ContactProps {
  id?: SectionId
  className?: string
}

// ─── Data ─────────────────────────────────────────────────────────────────────

const EMAIL = 'shakthissundar@gmail.com'
const PHONE = '+91 701-091-5220'
const LINKEDIN_URL = 'https://www.linkedin.com/in/shakthi-sundar/'
const GITHUB_URL = 'https://github.com/Shakthi-SSS1'

const CONTACT_LINKS: readonly ContactLink[] = [
  {
    id: 'email',
    label: 'Email',
    value: EMAIL,
    href: `mailto:${EMAIL}`,
    icon: <Mail className="h-4 w-4" />,
  },
  {
    id: 'phone',
    label: 'Phone',
    value: PHONE,
    href: `tel:${PHONE.replace(/\s|-/g, '')}`,
    icon: <Phone className="h-4 w-4" />,
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    value: 'Shakthi Sundar',
    href: LINKEDIN_URL,
    icon: <Briefcase className="h-4 w-4" />,
    isExternal: true,
  },
  {
    id: 'github',
    label: 'GitHub',
    value: 'github.com/Shakthi-SSS1',
    href: GITHUB_URL,
    icon: <Code2 className="h-4 w-4" />,
    isExternal: true,
  },
]

const INITIAL_FORM: FormState = {
  name: '',
  email: '',
  subject: '',
  message: '',
}

// ─── Animation variants ───────────────────────────────────────────────────────

const colVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.07, delayChildren: 0.04 } },
}

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 14 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.48, ease: [0.22, 1, 0.36, 1] },
  },
}

// ─── Sub-components ───────────────────────────────────────────────────────────

function ContactCard({ link }: { link: ContactLink }) {
  const isClickable = !link.isPlaceholder

  const inner = (
    <>
      <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#7895ff]/20 bg-[#7895ff]/[0.08] text-[#7895ff] transition-colors group-hover:border-[#7895ff]/40 group-hover:bg-[#7895ff]/[0.14]">
        {link.icon}
      </span>
      <div className="min-w-0">
        <p className="text-xs text-zinc-500">{link.label}</p>
        <p className="truncate text-sm font-medium text-[#f5f5f5]">{link.value}</p>
      </div>
    </>
  )

  const cls =
    'group flex items-center gap-3 rounded-2xl border border-white/[0.07] bg-[#111114] p-4 transition-colors hover:border-[#7895ff]/30'

  if (!isClickable) {
    return (
      <div
        className={cls}
        title="Placeholder — add GitHub URL when available"
        aria-label="GitHub profile — link not yet available"
      >
        {inner}
      </div>
    )
  }

  return (
    <a
      href={link.href}
      target={link.isExternal ? '_blank' : undefined}
      rel={link.isExternal ? 'noopener noreferrer' : undefined}
      className={cls}
    >
      {inner}
    </a>
  )
}

function FormField({
  label,
  id,
  required,
  children,
}: {
  label: string
  id: string
  required?: boolean
  children: React.ReactNode
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-xs font-medium text-zinc-400">
        {label}
        {required && <span className="ml-1 text-[#7895ff]">*</span>}
      </label>
      {children}
    </div>
  )
}

const inputCls =
  'w-full rounded-xl border border-white/[0.08] bg-white/[0.03] px-4 py-3 text-sm text-[#f5f5f5] placeholder-zinc-600 outline-none transition-colors focus:border-[#7895ff]/50 focus:bg-white/[0.05] focus:ring-1 focus:ring-[#7895ff]/30'

// ─── Contact form (mailto fallback, ready for backend integration) ─────────────

function ContactForm() {
  const [form, setForm] = useState<FormState>(INITIAL_FORM)
  const [status, _setStatus] = useState<FormStatus>('idle')
  const [errors, setErrors] = useState<Partial<FormState>>({})

  function handleChange(e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
    if (errors[name as keyof FormState]) {
      setErrors((prev) => ({ ...prev, [name]: '' }))
    }
  }

  function validate(): boolean {
    const next: Partial<FormState> = {}
    if (!form.name.trim()) next.name = 'Name is required.'
    if (!form.email.trim()) {
      next.email = 'Email is required.'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      next.email = 'Enter a valid email address.'
    }
    if (!form.message.trim()) next.message = 'Message is required.'
    setErrors(next)
    return Object.keys(next).length === 0
  }

  /**
   * Opens the user's email client pre-filled with the form data.
   * Replace this handler with a fetch() call to your preferred
   * backend / email service (Resend, EmailJS, etc.) when ready.
   */
  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (!validate()) return

    const subject = encodeURIComponent(form.subject || 'Portfolio enquiry')
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`,
    )
    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      aria-label="Contact form"
      className="flex flex-col gap-5"
    >
      {/* Name + Email row */}
      <div className="grid gap-4 sm:grid-cols-2">
        <FormField label="Name" id="name" required>
          <div className="relative">
            <User className="pointer-events-none absolute left-3.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-zinc-500" />
            <input
              id="name"
              name="name"
              type="text"
              value={form.name}
              onChange={handleChange}
              placeholder="Your name"
              autoComplete="name"
              className={[inputCls, 'pl-9', errors.name ? 'border-red-500/50' : ''].filter(Boolean).join(' ')}
            />
          </div>
          {errors.name && <p className="text-xs text-red-400">{errors.name}</p>}
        </FormField>

        <FormField label="Email" id="email" required>
          <div className="relative">
            <AtSign className="pointer-events-none absolute left-3.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-zinc-500" />
            <input
              id="email"
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              placeholder="your@email.com"
              autoComplete="email"
              className={[inputCls, 'pl-9', errors.email ? 'border-red-500/50' : ''].filter(Boolean).join(' ')}
            />
          </div>
          {errors.email && <p className="text-xs text-red-400">{errors.email}</p>}
        </FormField>
      </div>

      {/* Subject */}
      <FormField label="Subject" id="subject">
        <input
          id="subject"
          name="subject"
          type="text"
          value={form.subject}
          onChange={handleChange}
          placeholder="What's this about?"
          className={inputCls}
        />
      </FormField>

      {/* Message */}
      <FormField label="Message" id="message" required>
        <textarea
          id="message"
          name="message"
          rows={5}
          value={form.message}
          onChange={handleChange}
          placeholder="Tell me about your project, idea or question…"
          className={[inputCls, 'resize-none', errors.message ? 'border-red-500/50' : ''].filter(Boolean).join(' ')}
        />
        {errors.message && <p className="text-xs text-red-400">{errors.message}</p>}
      </FormField>

      {/* Submit */}
      <button
        type="submit"
        disabled={status !== 'idle'}
        className="group inline-flex items-center justify-center gap-2.5 self-start rounded-full bg-[#7895ff] px-6 py-3 text-sm font-semibold text-[#09090b] shadow-[0_0_24px_rgba(120,149,255,0.22)] transition-all hover:bg-[#8aa4ff] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7895ff] disabled:opacity-60"
      >
        <Send className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        Send Message
      </button>

      <p className="text-xs text-zinc-600">
        * This will open your default email client pre-filled with your message.
      </p>
    </form>
  )
}

// ─── Section ──────────────────────────────────────────────────────────────────

/**
 * Contact section with two-column layout: contact info + social links on the
 * left, pre-filled mailto form on the right.
 */
export function Contact({
  id = SECTION_IDS.contact,
  className = '',
}: ContactProps) {
  return (
    <SectionContainer id={id} ariaLabel="Contact" className={className}>
      <SectionHeading
        id={`${id}-heading`}
        eyebrow="Get in Touch"
        title="Have a project in mind? Let's talk."
        description="I'm always interested in connecting with people, exploring new opportunities and discussing ideas around software development, AI and technology."
      />

      <div className="mt-12 grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
        {/* ── Left: info + links ── */}
        <motion.div
          variants={colVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="flex flex-col gap-6"
        >
          <motion.div variants={fadeUp} className="flex flex-col gap-3">
            {CONTACT_LINKS.map((link) => (
              <ContactCard key={link.id} link={link} />
            ))}
          </motion.div>

          <motion.div
            variants={fadeUp}
            aria-hidden="true"
            className="h-px w-full bg-white/[0.05]"
          />

          <motion.p variants={fadeUp} className="text-xs leading-relaxed text-zinc-500">
            Prefer email? Write directly to{' '}
            <a
              href={`mailto:${EMAIL}`}
              className="text-[#7895ff] transition-colors hover:text-[#8aa4ff] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7895ff]"
            >
              {EMAIL}
            </a>{' '}
            and I'll get back to you as soon as possible.
          </motion.p>
        </motion.div>

        {/* ── Right: form ── */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
          className="rounded-2xl border border-white/[0.07] bg-[#111114] p-7 sm:p-8"
        >
          <div className="mb-6 flex items-center gap-2.5">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#7895ff]/20 bg-[#7895ff]/[0.08] text-[#7895ff]">
              <MessageSquare className="h-3.5 w-3.5" />
            </span>
            <span className="text-sm font-medium text-[#f5f5f5]">Send a message</span>
          </div>
          <ContactForm />
        </motion.div>
      </div>
    </SectionContainer>
  )
}
