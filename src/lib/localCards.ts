import { projects } from '../data/projects'
import { experience } from '../data/experience'
import { education } from '../data/profile'
import { awards } from '../data/awards'
import { certificates } from '../data/certificates'
import { paintings } from '../data/paintings'
import type { ChatCard } from '../types/chat'

const RESUME_PATH = '/RESUME_ACHYUTANANDA_SAHOO.pdf'

export function projectsToCards(): ChatCard[] {
  return projects.map((p) => {
    const link = p.github || p.demo || undefined
    return {
      title: p.title,
      subtitle: p.tech,
      description: p.description,
      link,
      linkLabel: link ? (link === p.github ? 'GitHub' : 'Live Demo') : undefined,
      image: p.thumbnail || undefined,
    }
  })
}

export function experienceToCards(): ChatCard[] {
  return experience.flatMap((group) =>
    group.entries.map((entry) => ({
      title: entry.title,
      subtitle: entry.duration + (entry.location ? ` · ${entry.location}` : ''),
      description: entry.highlights.join(' · '),
    })),
  )
}

export function educationToCards(): ChatCard[] {
  return education.map((e) => ({
    title: e.degree,
    subtitle: `${e.institution} · ${e.period}`,
    description: e.honors,
  }))
}

export function awardsToCards(): ChatCard[] {
  return awards.map((a) => ({ title: a.title, description: a.description }))
}

export function certificatesToCards(): ChatCard[] {
  return certificates.map((c) => ({ title: c.title, image: c.src }))
}

export function paintingsToCards(): ChatCard[] {
  return paintings.map((p) => ({ title: p.title, image: p.src }))
}

export function resumeToCards(): ChatCard[] {
  return [
    {
      title: 'Resume.pdf',
      description: 'View or download my full resume.',
      link: RESUME_PATH,
      linkLabel: 'Open Resume',
    },
  ]
}
