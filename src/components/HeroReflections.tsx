import { useState } from 'react'
import type { Hero, Need } from '../data/heroes'
import { addReflection, useReflections, type ReflectionDraft } from '../useReflections'
import { ReflectionForm } from './ReflectionForm'
import { ReflectionItem } from './ReflectionItem'

type HeroReflectionsProps = {
  hero: Hero
  need: Need | ''
}

// Unsaved text by hero id. Escape, back or the next hero removes the form, and the text must survive that.
const drafts = new Map<string, ReflectionDraft>()

export function HeroReflections({ hero, need }: HeroReflectionsProps) {
  const reflections = useReflections().filter((reflection) => reflection.heroId === hero.id)
  const [draft, setDraft] = useState(() => drafts.get(hero.id) ?? { need, text: '' })
  const [saved, setSaved] = useState(false)

  return (
    <section className="detail-section" aria-labelledby="hero-reflections-heading">
      <h3 id="hero-reflections-heading">Your reflections</h3>
      <ReflectionForm
        label={`What do you take from ${hero.name}?`}
        draft={draft}
        onChange={(next) => {
          if (next.text === '') drafts.delete(hero.id)
          else drafts.set(hero.id, next)
          setDraft(next)
          setSaved(false)
        }}
        onSave={(note) => {
          if (!addReflection(hero.id, note)) return false
          drafts.delete(hero.id)
          setDraft({ need, text: '' })
          setSaved(true)
          return true
        }}
      />
      <p className="visually-hidden" role="status">
        {saved && 'Reflection saved'}
      </p>
      {reflections.length > 0 && (
        <ul className="reflection-list">
          {reflections.map((reflection) => (
            <ReflectionItem key={reflection.id} reflection={reflection} />
          ))}
        </ul>
      )}
    </section>
  )
}
