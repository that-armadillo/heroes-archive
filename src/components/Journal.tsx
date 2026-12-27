import { useState } from 'react'
import type { Hero } from '../data/heroes'
import { importReflections, parseReflections, useReflections } from '../useReflections'
import { ReflectionItem } from './ReflectionItem'

type JournalProps = {
  onSelectHero: (hero: Hero) => void
}

export function Journal({ onSelectHero }: JournalProps) {
  const reflections = useReflections()
  const [selectedNeed, setSelectedNeed] = useState('')
  const [message, setMessage] = useState('')

  const needCounts = new Map<string, number>()
  for (const { need } of reflections) {
    if (need !== '') needCounts.set(need, (needCounts.get(need) ?? 0) + 1)
  }
  // The need you wrote about most comes first.
  const usedNeeds = [...needCounts].sort(([, a], [, b]) => b - a)
  // The last note with the selected need can be deleted or changed while the filter is on.
  const activeNeed = needCounts.has(selectedNeed) ? selectedNeed : ''
  const shown = reflections.filter((reflection) => activeNeed === '' || reflection.need === activeNeed)

  const exportFile = () => {
    const url = URL.createObjectURL(new Blob([JSON.stringify(reflections, null, 2)], { type: 'application/json' }))
    const link = document.createElement('a')
    link.href = url
    link.download = `heroes-archive-reflections-${new Date().toISOString().slice(0, 10)}.json`
    link.click()
    // Safari can still be reading the file when click() returns.
    setTimeout(() => URL.revokeObjectURL(url), 60_000)
  }

  const importFile = async (file: File) => {
    const imported = parseReflections(await file.text().catch(() => ''))
    if (!imported) {
      setMessage('That file is not a reflections export. Nothing changed.')
      return
    }
    const changed = importReflections(imported)
    if (changed === null) setMessage('This browser did not save the notes. Nothing changed.')
    else if (changed === 0) setMessage('You already have every note in that file.')
    else setMessage(`Imported ${changed} ${changed === 1 ? 'note' : 'notes'}.`)
  }

  return (
    <div className="journal">
      <section className="intro-panel" aria-labelledby="journal-title">
        <h1 id="journal-title">Journal</h1>
        <p>What you took from your heroes, newest first.</p>
      </section>

      {usedNeeds.length > 0 && (
        <div className="need-picker__options" role="group" aria-label="Filter by what you needed">
          {usedNeeds.map(([need, count]) => (
            <button
              className={`chip ${activeNeed === need ? 'chip--active' : ''}`}
              key={need}
              type="button"
              aria-pressed={activeNeed === need}
              onClick={() => setSelectedNeed(activeNeed === need ? '' : need)}
            >
              {need} <span className="filter-count">{count}</span>
            </button>
          ))}
        </div>
      )}

      {shown.length > 0 ? (
        <ul className="reflection-list">
          {shown.map((reflection) => (
            <ReflectionItem key={reflection.id} reflection={reflection} onSelectHero={onSelectHero} />
          ))}
        </ul>
      ) : (
        <div className="empty-state">
          <h2>No reflections yet</h2>
          <p>Open a hero and write down what you take from them. Your notes are collected here.</p>
        </div>
      )}

      <section className="journal__backup" aria-labelledby="journal-backup-heading">
        <h2 id="journal-backup-heading">Backup</h2>
        <p>
          Your notes are saved only in this browser. Export them to keep a copy or to move them to another device, then
          import the file there.
        </p>
        <div className="reflection-actions">
          <button className="pill-button" type="button" onClick={exportFile} disabled={reflections.length === 0}>
            Export notes
          </button>
          <label className="pill-button">
            Import notes
            <input
              className="visually-hidden"
              type="file"
              accept=".json,application/json"
              onChange={(event) => {
                const file = event.target.files?.[0]
                // Cleared, so choosing the same file again still fires a change.
                event.target.value = ''
                if (file) void importFile(file)
              }}
            />
          </label>
        </div>
        <p role="status">{message}</p>
      </section>
    </div>
  )
}
