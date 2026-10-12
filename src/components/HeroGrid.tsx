import type { Hero } from '../data/heroes'
import { HeroCard } from './HeroCard'

type HeroGridProps = {
  heroes: Hero[]
  selectedHero: Hero | null
  onSelectHero: (hero: Hero) => void
}

export function HeroGrid({ heroes, selectedHero, onSelectHero }: HeroGridProps) {
  if (heroes.length === 0) {
    return (
      <div className="empty-state">
        <h2>No entries found</h2>
        <p>Clear a filter or search for another virtue, source, or lesson.</p>
      </div>
    )
  }

  return (
    <div className="hero-grid" aria-live="polite">
      {heroes.map((hero) => (
        <HeroCard
          hero={hero}
          isSelected={selectedHero?.id === hero.id}
          key={hero.id}
          onSelect={onSelectHero}
        />
      ))}
    </div>
  )
}
