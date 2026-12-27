import { heroes, type Hero } from '../data/heroes'

type RelatedHeroesProps = {
  hero: Hero
  onSelectHero: (hero: Hero) => void
}

const listFormat = new Intl.ListFormat('en')

// The three heroes that share the most virtues. The primary virtue of the open hero counts double.
const findRelated = (hero: Hero) =>
  heroes
    .filter((other) => other !== hero)
    .map((other) => ({ hero: other, shared: hero.virtues.filter((virtue) => other.virtues.includes(virtue)) }))
    .filter(({ shared }) => shared.length > 0)
    .map((match) => ({ ...match, score: match.shared.length + (match.shared.includes(hero.primaryVirtue) ? 1 : 0) }))
    .sort((a, b) => b.score - a.score)
    .slice(0, 3)

export function RelatedHeroes({ hero, onSelectHero }: RelatedHeroesProps) {
  const related = findRelated(hero)
  if (related.length === 0) return null

  return (
    <section className="detail-section" aria-labelledby="related-heroes-heading">
      <h3 id="related-heroes-heading">Related heroes</h3>
      <ul className="related-heroes">
        {related.map(({ hero: other, shared }) => (
          <li key={other.id}>
            <button type="button" onClick={() => onSelectHero(other)}>
              <img src={other.image} alt="" loading="lazy" decoding="async" />
              <span>
                <span className="related-heroes__name">{other.name}</span>
                <span className="related-heroes__shared">Also {listFormat.format(shared)}</span>
              </span>
            </button>
          </li>
        ))}
      </ul>
    </section>
  )
}
