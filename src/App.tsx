import { useState } from 'react'
import { SearchBar } from './components/SearchBar'
import { StatCard } from './components/StatCard'
import { Dock } from './components/Dock'
import { ProjectsWindow } from './components/ProjectsWindow'
import { ExperienceWindow } from './components/ExperienceWindow'

type OpenWindow = 'projects' | 'experience' | null

function App() {
  const [openWindow, setOpenWindow] = useState<OpenWindow>(null)

  return (
    <div className="flex min-h-screen flex-col gap-6 bg-white p-6">
      <SearchBar />

      <div className="flex flex-1 gap-6">
        <StatCard label="Leetcode Stats" />
        <StatCard label="Github Stats" />
      </div>

      <Dock
        onOpenProjects={() => setOpenWindow('projects')}
        onOpenExperience={() => setOpenWindow('experience')}
      />

      {openWindow === 'projects' && (
        <ProjectsWindow onClose={() => setOpenWindow(null)} />
      )}
      {openWindow === 'experience' && (
        <ExperienceWindow onClose={() => setOpenWindow(null)} />
      )}
    </div>
  )
}

export default App
