import type { Hero } from '../data/heroes'
import { Tag } from './Tag'

type HeroCardProps = {
  hero: Hero
  isSelected: boolean
  onSelect: (hero: Hero) => void
}

export function HeroCard({ hero, isSelected, onSelect }: HeroCardProps) {
  const title = hero.alias ? `${hero.name} / ${hero.alias}` : hero.name

  return (
    <button
      className={`hero-card ${isSelected ? 'hero-card--selected' : ''}`}
      type="button"
      onClick={() => onSelect(hero)}
      aria-pressed={isSelected}
    >
      <img className="hero-card__image" src={hero.image} alt="" />
      <div className="hero-card__body">
        <div>
          <h3>{title}</h3>
          <p className="hero-card__source">{hero.source}</p>
        </div>
        <div className="primary-virtue">
          <span>Primary Virtue</span>
          <strong>{hero.primaryVirtue}</strong>
        </div>
        <div className="tag-row">
          {hero.virtues.map((virtue) => (
            <Tag key={virtue} label={virtue} />
          ))}
        </div>
        <p className="hero-card__prompt">Look to them when {hero.lookToThemWhen.toLowerCase()}</p>
      </div>
    </button>
  )
}
