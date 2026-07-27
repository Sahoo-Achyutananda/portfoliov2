import { SearchBar } from './components/SearchBar'
import { StatCard } from './components/StatCard'
import { Dock } from './components/Dock'
import { ProjectsWindow } from './components/ProjectsWindow'
import { ExperienceWindow } from './components/ExperienceWindow'
import { useWindows } from './hooks/useWindows'

function App() {
  const { windows, openWindow, closeWindow, focusWindow, moveWindow } = useWindows()

  return (
    <div className="relative flex min-h-screen flex-col gap-6 bg-white p-6">
      <SearchBar />

      <div className="flex flex-1 gap-6">
        <StatCard label="Leetcode Stats" />
        <StatCard label="Github Stats" />
      </div>

      <Dock
        onOpenProjects={() => openWindow('projects')}
        onOpenExperience={() => openWindow('experience')}
      />

      {windows.map((win) => {
        const shared = {
          x: win.x,
          y: win.y,
          zIndex: win.zIndex,
          onClose: () => closeWindow(win.id),
          onFocus: () => focusWindow(win.id),
          onMove: (x: number, y: number) => moveWindow(win.id, x, y),
        }

        return win.type === 'projects' ? (
          <ProjectsWindow key={win.id} {...shared} />
        ) : (
          <ExperienceWindow key={win.id} {...shared} />
        )
      })}
    </div>
  )
}

export default App
