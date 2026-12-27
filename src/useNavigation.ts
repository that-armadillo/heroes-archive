import { useEffect, useState } from 'react'
import { heroes, type Hero } from './data/heroes'

const readView = () => ({
  selectedHero: heroes.find((hero) => hero.id === history.state?.heroId) ?? null,
  journalOpen: history.state?.journal === true,
})

// The open hero and the journal live in the browser history entry, so the phone's back button
// or swipe closes them instead of leaving the site.
export function useNavigation() {
  const [view, setView] = useState(readView)

  useEffect(() => {
    const syncWithHistory = () => setView(readView())
    window.addEventListener('popstate', syncWithHistory)
    return () => window.removeEventListener('popstate', syncWithHistory)
  }, [])

  const push = (state: { heroId?: string; journal?: boolean } | null) => {
    history.pushState(state, '')
    setView(readView())
  }

  return {
    ...view,
    // Keeps the journal in the entry, so it stays behind a hero that was opened from it.
    openHero: (hero: Hero) => push({ ...history.state, heroId: hero.id }),
    // Replaces the entry, so one back press closes the view however many heroes were browsed.
    switchHero: (hero: Hero) => {
      history.replaceState({ ...history.state, heroId: hero.id }, '')
      setView(readView())
    },
    closeHero: () => history.back(),
    // Moves on to the list as a new step, so back returns to the hero.
    leaveHero: () => push(null),
    openJournal: () => push({ journal: true }),
    closeJournal: () => history.back(),
  }
}
