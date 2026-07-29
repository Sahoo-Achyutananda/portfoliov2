export interface Award {
  id: string
  title: string
  description: string
}

export const awards: Award[] = [
  {
    id: 'gate-cs-2025',
    title: 'GATE CS 2025',
    description: 'AIR 1814 (98.94 percentile)',
  },
  {
    id: 'pgee',
    title: 'PGEE',
    description: 'Rank 150',
  },
  {
    id: 'rising-star-award',
    title: 'Rising Star Award',
    description: 'Ciranta IT Services (2023)',
  },
  {
    id: 'dsa-problems',
    title: '800+ DSA Problems',
    description: 'Solved across LeetCode & GeeksforGeeks',
  },
]
