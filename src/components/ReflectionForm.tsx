import { useId, useState } from 'react'
import { needs } from '../data/heroes'
import type { ReflectionDraft } from '../useReflections'

type ReflectionFormProps = {
  label: string
  draft: ReflectionDraft
  onChange: (draft: ReflectionDraft) => void
  // Returns false when the note could not be saved.
  onSave: (draft: ReflectionDraft) => boolean
  onCancel?: () => void
}

export function ReflectionForm({ label, draft, onChange, onSave, onCancel }: ReflectionFormProps) {
  const id = useId()
  const [failed, setFailed] = useState(false)
  const options: readonly string[] = needs

  return (
    <form
      className="reflection-form"
      onSubmit={(event) => {
        event.preventDefault()
        const text = draft.text.trim()
        if (text !== '') setFailed(!onSave({ ...draft, text }))
      }}
    >
      <label htmlFor={`${id}-text`}>{label}</label>
      <textarea
        id={`${id}-text`}
        value={draft.text}
        autoFocus={onCancel !== undefined}
        required
        rows={3}
        onChange={(event) => onChange({ ...draft, text: event.target.value })}
      />
      <label htmlFor={`${id}-need`}>What you needed (optional)</label>
      <select
        id={`${id}-need`}
        value={draft.need}
        onChange={(event) => onChange({ ...draft, need: event.target.value })}
      >
        <option value="">Nothing in particular</option>
        {/* A note can hold a need that is no longer in the list. */}
        {draft.need !== '' && !options.includes(draft.need) && <option>{draft.need}</option>}
        {options.map((need) => (
          <option key={need}>{need}</option>
        ))}
      </select>
      <div className="reflection-actions">
        <button className="pill-button" type="submit">
          Save reflection
        </button>
        {onCancel && (
          <button className="pill-button" type="button" onClick={onCancel}>
            Cancel
          </button>
        )}
      </div>
      <p className="form-error" role="alert">
        {failed && 'This browser did not save the note. Copy your text before you leave the page.'}
      </p>
    </form>
  )
}
