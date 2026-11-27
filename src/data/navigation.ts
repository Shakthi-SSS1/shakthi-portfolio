import type { NavItem, SectionId } from './types'

export const SECTION_IDS = {
  hero: 'hero',
  about: 'about',
  skills: 'skills',
  experience: 'experience',
  projects: 'projects',
  achievements: 'achievements',
  contact: 'contact',
} as const satisfies Record<SectionId, SectionId>

export const NAV_ITEMS: readonly NavItem[] = [
  { id: SECTION_IDS.about, label: 'About', href: '#about' },
  { id: SECTION_IDS.skills, label: 'Skills', href: '#skills' },
  { id: SECTION_IDS.experience, label: 'Experience', href: '#experience' },
  { id: SECTION_IDS.projects, label: 'Projects', href: '#projects' },
  { id: SECTION_IDS.achievements, label: 'Achievements', href: '#achievements' },
  { id: SECTION_IDS.contact, label: 'Contact', href: '#contact' },
]
