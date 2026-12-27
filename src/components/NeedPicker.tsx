import type { Hero, Need } from '../data/heroes'
import { HeroGrid } from './HeroGrid'

type NeedPickerProps = {
  needs: readonly Need[]
  selectedNeed: Need | ''
  heroes: Hero[]
  onSelect: (need: Need | '') => void
  onSelectHero: (hero: Hero) => void
}

export function NeedPicker({ needs, selectedNeed, heroes, onSelect, onSelectHero }: NeedPickerProps) {
  return (
    <section className="need-picker" aria-labelledby="need-picker-heading">
      <h2 id="need-picker-heading">What do you need today?</h2>
      <div className="need-picker__options">
        {needs.map((need) => (
          <button
            className={`chip ${selectedNeed === need ? 'chip--active' : ''}`}
            key={need}
            type="button"
            aria-pressed={selectedNeed === need}
            onClick={() => onSelect(selectedNeed === need ? '' : need)}
          >
            {need}
          </button>
        ))}
      </div>
      <p className="visually-hidden" role="status">
        {selectedNeed !== '' && `${selectedNeed}: look to ${heroes.map((hero) => hero.name).join(', ')}`}
      </p>
      {selectedNeed !== '' && <HeroGrid heroes={heroes} onSelectHero={onSelectHero} />}
    </section>
  )
}
