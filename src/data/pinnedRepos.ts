export interface PinnedRepo {
  name: string
  description: string
  language: string
  url: string
}

export const pinnedRepos: PinnedRepo[] = [
  {
    name: 'mygit',
    description: 'A git like version control system. A personal project done during the summer of 2026.',
    language: 'TypeScript',
    url: 'https://github.com/Sahoo-Achyutananda/mygit',
  },
  {
    name: 'mini-BitTorrent',
    description: 'A simple distributed file system (a mini bit torrent) built using C++.',
    language: 'C++',
    url: 'https://github.com/Sahoo-Achyutananda/mini-BitTorrent',
  }
]
