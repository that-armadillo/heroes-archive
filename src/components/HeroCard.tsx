import type { Hero } from '../data/heroes'

type HeroCardProps = {
  hero: Hero
  onSelect: (hero: Hero) => void
}

export function HeroCard({ hero, onSelect }: HeroCardProps) {
  // The no-break space keeps a wrapped line from starting with the slash.
  const title = hero.alias ? `${hero.name}\u00a0/ ${hero.alias}` : hero.name
  const source = hero.source.replace(' / ', '\u00a0/ ')
  const prompt = hero.lookToThemWhen.charAt(0).toLowerCase() + hero.lookToThemWhen.slice(1)

  return (
    <article className="hero-card">
      <img className="hero-card__image" src={hero.image} alt="" loading="lazy" decoding="async" />
      <div className="hero-card__heading">
        <h3>
          <button className="hero-card__open" type="button" aria-haspopup="dialog" onClick={() => onSelect(hero)}>
            {title}
          </button>
        </h3>
        <p className="hero-card__source">{source}</p>
      </div>
      <p className="hero-card__prompt">Look to them when {prompt}</p>
      <ul className="hero-card__virtues">
        <li className="hero-card__primary">
          <span className="visually-hidden">Primary virtue: </span>
          {hero.primaryVirtue}
        </li>
        {hero.virtues
          .filter((virtue) => virtue !== hero.primaryVirtue)
          .map((virtue) => (
            <li key={virtue}>{virtue}</li>
          ))}
      </ul>
    </article>
  )
}
