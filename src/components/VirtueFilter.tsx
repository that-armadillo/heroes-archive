type VirtueFilterProps = {
  virtues: readonly string[]
  selectedVirtue: string
  onSelect: (virtue: string) => void
}

export function VirtueFilter({ virtues, selectedVirtue, onSelect }: VirtueFilterProps) {
  return (
    <section className="filter-section" aria-labelledby="virtue-filter-heading">
      <h2 id="virtue-filter-heading">Virtues</h2>
      <div className="chip-list">
        {virtues.map((virtue) => (
          <button
            className={`chip ${selectedVirtue === virtue ? 'chip--active' : ''}`}
            key={virtue}
            type="button"
            onClick={() => onSelect(selectedVirtue === virtue ? '' : virtue)}
          >
            {virtue}
          </button>
        ))}
      </div>
    </section>
  )
}
