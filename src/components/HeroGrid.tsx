import type { Hero } from '../data/heroes'
import { HeroCard } from './HeroCard'

type HeroGridProps = {
  heroes: Hero[]
  onSelectHero: (hero: Hero) => void
}

export function HeroGrid({ heroes, onSelectHero }: HeroGridProps) {
  if (heroes.length === 0) {
    return (
      <div className="empty-state">
        <h2>No entries found</h2>
        <p>Clear a filter or search for another virtue, source, or lesson.</p>
      </div>
    )
  }

  return (
    <div className="hero-grid">
      {heroes.map((hero) => (
        <HeroCard hero={hero} key={hero.id} onSelect={onSelectHero} />
      ))}
    </div>
  )
}
