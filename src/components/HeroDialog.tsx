import { useLayoutEffect, useRef } from 'react'
import type { Hero, Need, Virtue } from '../data/heroes'
import { HeroDetail } from './HeroDetail'

type HeroDialogProps = {
  hero: Hero
  heroes: Hero[]
  need: Need | ''
  onClose: () => void
  onSwitchHero: (hero: Hero) => void
  onSelectVirtue: (virtue: Virtue) => void
}

export function HeroDialog({ hero, heroes, need, onClose, onSwitchHero, onSelectVirtue }: HeroDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const pressedBackdrop = useRef(false)
  const index = heroes.indexOf(hero)

  // A layout effect, because its cleanup runs while the dialog is still in the page.
  // Closing it there returns focus to the card when the back button removes the dialog.
  useLayoutEffect(() => {
    const dialog = dialogRef.current
    dialog?.showModal()
    return () => dialog?.close()
  }, [])

  useLayoutEffect(() => {
    dialogRef.current?.scrollTo(0, 0)
  }, [hero])

  const step = (offset: number) => onSwitchHero(heroes[(index + offset + heroes.length) % heroes.length])

  // The content fills the dialog, so an event on the dialog itself is on the backdrop.
  // `closedby="any"` would do this, but Safari does not support it. The press must also
  // start on the backdrop, so a text selection that ends there does not close the dialog.
  return (
    <dialog
      ref={dialogRef}
      className="modal-dialog"
      aria-labelledby="hero-detail-title"
      onClose={(event) => {
        // StrictMode closes and reopens the dialog in development. That is not a dismissal.
        if (!event.currentTarget.open) onClose()
      }}
      onKeyDown={(event) => {
        if (event.altKey || event.ctrlKey || event.metaKey || heroes.length < 2) return
        // The arrow keys move the caret in a note and change the option in a list.
        if ((event.target as Element).matches('textarea, select')) return
        if (event.key === 'ArrowLeft') step(-1)
        if (event.key === 'ArrowRight') step(1)
      }}
      onPointerDown={(event) => {
        pressedBackdrop.current = event.target === event.currentTarget
      }}
      onClick={(event) => {
        if (pressedBackdrop.current && event.target === event.currentTarget) event.currentTarget.close()
      }}
    >
      <button className="modal-close" type="button" onClick={() => dialogRef.current?.close()} aria-label="Close detail view">
        <svg viewBox="0 0 16 16" aria-hidden="true">
          <path d="M3 3l10 10M13 3L3 13" />
        </svg>
      </button>
      <HeroDetail
        hero={hero}
        need={need}
        onSelectVirtue={onSelectVirtue}
        onSelectRelated={(related) => {
          // The pressed button goes away with the old hero, so focus moves to the title first.
          dialogRef.current?.querySelector<HTMLElement>('#hero-detail-title')?.focus({ preventScroll: true })
          onSwitchHero(related)
        }}
      />
      {heroes.length > 1 && (
        <nav className="modal-nav" aria-label="Browse heroes">
          <button type="button" onClick={() => step(-1)}>
            <span aria-hidden="true">←</span> Previous
          </button>
          <span role="status">
            <span className="visually-hidden">{hero.name}, </span>
            {index + 1} of {heroes.length}
          </span>
          <button type="button" onClick={() => step(1)}>
            Next <span aria-hidden="true">→</span>
          </button>
        </nav>
      )}
    </dialog>
  )
}
