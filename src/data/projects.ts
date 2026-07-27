export interface Project {
  id: string
  fileName: string
  description: string
  link: string
}

export const projects: Project[] = [
  {
    id: 'project-one',
    fileName: 'project-one.txt',
    description: 'Placeholder description for project one. Replace with real details.',
    link: 'https://github.com/',
  },
  {
    id: 'project-two',
    fileName: 'project-two.txt',
    description: 'Placeholder description for project two. Replace with real details.',
    link: 'https://github.com/',
  },
  {
    id: 'project-three',
    fileName: 'project-three.txt',
    description: 'Placeholder description for project three. Replace with real details.',
    link: 'https://github.com/',
  },
]
