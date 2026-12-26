import type { Virtue } from '../data/heroes'

type VirtueFilterProps = {
  virtues: readonly Virtue[]
  selectedVirtue: Virtue | ''
  onSelect: (virtue: Virtue | '') => void
}

export function VirtueFilter({ virtues, selectedVirtue, onSelect }: VirtueFilterProps) {
  return (
    <section className="filter-section filter-section--virtues" aria-labelledby="virtue-filter-heading">
      <h2 id="virtue-filter-heading">Virtues</h2>
      <div className="chip-list">
        {virtues.map((virtue) => (
          <button
            className={`chip ${selectedVirtue === virtue ? 'chip--active' : ''}`}
            key={virtue}
            type="button"
            aria-pressed={selectedVirtue === virtue}
            onClick={() => onSelect(selectedVirtue === virtue ? '' : virtue)}
          >
            {virtue}
          </button>
        ))}
      </div>
    </section>
  )
}
