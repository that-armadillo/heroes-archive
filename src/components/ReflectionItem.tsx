import { useRef, useState } from 'react'
import { heroes, type Hero } from '../data/heroes'
import { deleteReflection, updateReflection, type Reflection, type ReflectionDraft } from '../useReflections'
import { ReflectionForm } from './ReflectionForm'

type ReflectionItemProps = {
  reflection: Reflection
  // Set in the journal, where each note also shows its hero.
  onSelectHero?: (hero: Hero) => void
}

const dateFormat = new Intl.DateTimeFormat('en', { dateStyle: 'long' })

export function ReflectionItem({ reflection, onSelectHero }: ReflectionItemProps) {
  const [edit, setEdit] = useState<ReflectionDraft | null>(null)
  const itemRef = useRef<HTMLLIElement>(null)
  const hero = heroes.find(({ id }) => id === reflection.heroId)
  const date = dateFormat.format(new Date(reflection.createdAt))
  const name = `${hero?.name ?? reflection.heroId}, ${date}`

  // The form goes away with the focus in it, so the focus moves to the note.
  const closeEdit = () => {
    itemRef.current?.focus()
    setEdit(null)
  }

  return (
    <li className="reflection" ref={itemRef} tabIndex={-1}>
      {onSelectHero && (
        <div className="reflection__hero">
          {hero && <img src={hero.image} alt="" loading="lazy" decoding="async" />}
          <h2>
            {hero ? (
              <button type="button" aria-haspopup="dialog" onClick={() => onSelectHero(hero)}>
                {hero.name}
              </button>
            ) : (
              reflection.heroId
            )}
          </h2>
        </div>
      )}
      <p className="reflection__meta">
        <time dateTime={reflection.createdAt}>{date}</time>
        {reflection.need !== '' && <span>{reflection.need}</span>}
      </p>
      {edit ? (
        <ReflectionForm
          label="Edit your reflection"
          draft={edit}
          onChange={setEdit}
          onSave={(draft) => {
            const saved = updateReflection(reflection.id, draft)
            if (saved) closeEdit()
            return saved
          }}
          onCancel={closeEdit}
        />
      ) : (
        <>
          <p className="reflection__text">{reflection.text}</p>
          <div className="reflection-actions">
            <button
              className="text-button"
              type="button"
              aria-label={`Edit reflection: ${name}`}
              onClick={() => setEdit({ need: reflection.need, text: reflection.text })}
            >
              Edit
            </button>
            <button
              className="text-button"
              type="button"
              aria-label={`Delete reflection: ${name}`}
              onClick={() => {
                if (window.confirm('Delete this reflection? You cannot undo this.')) deleteReflection(reflection.id)
              }}
            >
              Delete
            </button>
          </div>
        </>
      )}
    </li>
  )
}
