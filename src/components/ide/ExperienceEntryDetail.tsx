import type { ExperienceEntry } from '../../data/experience'

interface ExperienceEntryDetailProps {
  entry: ExperienceEntry
}

export function ExperienceEntryDetail({ entry }: ExperienceEntryDetailProps) {
  return (
    <div className="h-full overflow-y-auto p-6">
      <h3 className="font-display text-[13px] text-[var(--ide-text)]">{entry.title}</h3>
      <p className="mt-2 text-sm text-[var(--ide-text-muted)]">
        {entry.duration}
        {entry.location ? ` · ${entry.location}` : ''}
      </p>
      <ul className="mt-4 list-disc space-y-1.5 pl-5 text-sm text-[var(--ide-text)]">
        {entry.highlights.map((highlight) => (
          <li key={highlight}>{highlight}</li>
        ))}
      </ul>
    </div>
  )
}
