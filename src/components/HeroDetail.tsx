import type { Hero } from '../data/heroes'
import { Tag } from './Tag'

type HeroDetailProps = {
  hero: Hero
}

export function HeroDetail({ hero }: HeroDetailProps) {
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
          <strong>{hero.primaryVirtue}</strong>
        </div>
        <div className="tag-row">
          {hero.virtues
            .filter((virtue) => virtue !== hero.primaryVirtue)
            .map((virtue) => (
              <Tag key={virtue} label={virtue} />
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
