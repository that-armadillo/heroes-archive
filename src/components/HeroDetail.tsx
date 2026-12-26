import type { Hero, Virtue } from '../data/heroes'

type HeroDetailProps = {
  hero: Hero
  onSelectVirtue: (virtue: Virtue) => void
}

export function HeroDetail({ hero, onSelectVirtue }: HeroDetailProps) {
  const title = hero.alias ? `${hero.name} / ${hero.alias}` : hero.name

  return (
    <article className="detail-panel">
      <div className="detail-panel__media">
        <img src={hero.image} alt="" />
      </div>
      <div className="detail-panel__body">
        <p className="detail-panel__source">{hero.source}</p>
        <h2 id="hero-detail-title">{title}</h2>
        <div className="primary-virtue primary-virtue--detail">
          <span>Primary Virtue</span>
          <button type="button" aria-label={`${hero.primaryVirtue}: show all heroes`} onClick={() => onSelectVirtue(hero.primaryVirtue)}>
            {hero.primaryVirtue}
          </button>
        </div>
        <div className="tag-row">
          {hero.virtues
            .filter((virtue) => virtue !== hero.primaryVirtue)
            .map((virtue) => (
              <button
                className="chip"
                key={virtue}
                type="button"
                aria-label={`${virtue}: show all heroes`}
                onClick={() => onSelectVirtue(virtue)}
              >
                {virtue}
              </button>
            ))}
        </div>
        <p className="detail-panel__description">{hero.shortDescription}</p>

        <section className="reflection-block">
          <h3>Look to them when</h3>
          <p>{hero.lookToThemWhen}</p>
        </section>

        <section className="reflection-block">
          <h3>Strengths</h3>
          <ul>
            {hero.strengths.map((strength) => (
              <li key={strength}>{strength}</li>
            ))}
          </ul>
        </section>

        <section className="reflection-block">
          <h3>Flaws / shadow side</h3>
          <ul>
            {hero.flaws.map((flaw) => (
              <li key={flaw}>{flaw}</li>
            ))}
          </ul>
        </section>

        <section className="lesson-block">
          <h3>Core lesson</h3>
          <p>{hero.lesson}</p>
        </section>
      </div>
    </article>
  )
}
