import type { Hero } from '../data/heroes'
import { Tag } from './Tag'

type HeroCardProps = {
  hero: Hero
  onSelect: (hero: Hero) => void
}

export function HeroCard({ hero, onSelect }: HeroCardProps) {
  const title = hero.alias ? `${hero.name} / ${hero.alias}` : hero.name
  const prompt = hero.lookToThemWhen.charAt(0).toLowerCase() + hero.lookToThemWhen.slice(1)

  return (
    <article className="hero-card">
      <img className="hero-card__image" src={hero.image} alt="" loading="lazy" decoding="async" />
      <div className="hero-card__body">
        <div className="hero-card__heading">
          <h3>
            <button className="hero-card__open" type="button" aria-haspopup="dialog" onClick={() => onSelect(hero)}>
              {title}
            </button>
          </h3>
          <p className="hero-card__source">{hero.source}</p>
        </div>
        <div className="primary-virtue">
          <span>Primary Virtue</span>
          <strong>{hero.primaryVirtue}</strong>
        </div>
        <div className="tag-row">
          {hero.virtues
            .filter((virtue) => virtue !== hero.primaryVirtue)
            .map((virtue) => (
              <Tag key={virtue} label={virtue} />
            ))}
        </div>
        <p className="hero-card__prompt">Look to them when {prompt}</p>
      </div>
    </article>
  )
}
