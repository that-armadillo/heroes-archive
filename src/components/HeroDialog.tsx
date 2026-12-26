import { useEffect, useRef } from 'react'
import type { Hero } from '../data/heroes'
import { HeroDetail } from './HeroDetail'

type HeroDialogProps = {
  hero: Hero
  onClose: () => void
}

export function HeroDialog({ hero, onClose }: HeroDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const pressedBackdrop = useRef(false)

  useEffect(() => {
    const dialog = dialogRef.current
    if (dialog && !dialog.open) dialog.showModal()
  }, [])

  // The content fills the dialog, so an event on the dialog itself is on the backdrop.
  // `closedby="any"` would do this, but Safari does not support it. The press must also
  // start on the backdrop, so a text selection that ends there does not close the dialog.
  return (
    <dialog
      ref={dialogRef}
      className="modal-dialog"
      aria-labelledby="hero-detail-title"
      onClose={onClose}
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
      <HeroDetail hero={hero} />
    </dialog>
  )
}
