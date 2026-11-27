export type SectionId =
  | 'hero'
  | 'about'
  | 'skills'
  | 'experience'
  | 'projects'
  | 'achievements'
  | 'contact'

export interface NavItem {
  id: SectionId
  label: string
  href: `#${SectionId}`
}

export interface ActionLink {
  label: string
  href: string
  external?: boolean
}

export interface SkillCategory {
  id: string
  title: string
  items: readonly string[]
}

export interface ExperienceEntry {
  id: string
  role: string
  organization: string
  period: string
  location?: string
  highlights: readonly string[]
}

export interface ProjectEntry {
  id: string
  title: string
  summary: string
  tags: readonly string[]
  liveUrl?: string
  repoUrl?: string
  featured?: boolean
}

export interface AchievementEntry {
  id: string
  title: string
  issuer?: string
  date?: string
  description?: string
  url?: string
}

export interface ContactChannel {
  id: string
  label: string
  value: string
  href: string
}
