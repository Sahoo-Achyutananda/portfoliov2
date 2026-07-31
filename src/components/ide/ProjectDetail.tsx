import type { Project } from '../../data/projects'

interface ProjectDetailProps {
  project: Project
}

export function ProjectDetail({ project }: ProjectDetailProps) {
  return (
    <div className="h-full overflow-y-auto p-6">
      <h3 className="font-display text-xl text-[var(--ide-text)]">{project.title}</h3>

      <p className="mt-2 text-sm text-[var(--ide-text-muted)]">
        {project.tech}
        {project.association ? ` · ${project.association}` : ''}
      </p>

      <p className="mt-4 text-sm leading-relaxed text-[var(--ide-text)]">{project.description}</p>

      {project.special && (
        <div className="mt-4 flex flex-wrap gap-2">
          {project.special.map((tag) => (
            <span
              key={tag}
              className="border border-[var(--ide-border)] px-2 py-1 text-xs text-[var(--ide-text-muted)]"
            >
              {tag}
            </span>
          ))}
        </div>
      )}

      <div className="mt-4 flex gap-4">
        {project.github && (
          <a
            href={project.github}
            target="_blank"
            rel="noreferrer"
            className="text-sm font-medium text-[var(--window-accent)] underline underline-offset-2"
          >
            GitHub
          </a>
        )}
        {project.demo && (
          <a
            href={project.demo}
            target="_blank"
            rel="noreferrer"
            className="text-sm font-medium text-[var(--window-accent)] underline underline-offset-2"
          >
            Live Demo
          </a>
        )}
      </div>
    </div>
  )
}
