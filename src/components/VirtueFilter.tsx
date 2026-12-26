import { useEffect, useRef } from 'react'
import type { Virtue } from '../data/heroes'

type VirtueFilterProps = {
  virtues: readonly Virtue[]
  counts: Record<Virtue, number>
  selectedVirtue: Virtue | ''
  onSelect: (virtue: Virtue | '') => void
}

export function VirtueFilter({ virtues, counts, selectedVirtue, onSelect }: VirtueFilterProps) {
  const listRef = useRef<HTMLDivElement>(null)

  // On phones the chips are one swipeable row, and the active one can be out of sight.
  useEffect(() => {
    if (selectedVirtue === '') return
    listRef.current?.querySelector('[aria-pressed="true"]')?.scrollIntoView({ block: 'nearest', inline: 'nearest' })
  }, [selectedVirtue])

  return (
    <section className="filter-section filter-section--virtues" aria-labelledby="virtue-filter-heading">
      <h2 id="virtue-filter-heading">Virtues</h2>
      <div className="chip-list" ref={listRef}>
        {virtues.map((virtue) => (
          <button
            className={`chip ${selectedVirtue === virtue ? 'chip--active' : ''}`}
            key={virtue}
            type="button"
            aria-pressed={selectedVirtue === virtue}
            disabled={counts[virtue] === 0 && selectedVirtue !== virtue}
            onClick={() => onSelect(selectedVirtue === virtue ? '' : virtue)}
          >
            {virtue} <span className="filter-count">{counts[virtue]}</span>
          </button>
        ))}
      </div>
    </section>
  )
}
