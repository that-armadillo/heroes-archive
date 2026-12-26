import { useEffect, useState } from 'react'
import { heroes, type Hero } from './data/heroes'

const readHero = (): Hero | null => heroes.find((hero) => hero.id === history.state?.heroId) ?? null

// The open hero lives in the browser history entry, so the phone's back button or swipe
// closes the detail view instead of leaving the site.
export function useSelectedHero() {
  const [selectedHero, setSelectedHero] = useState(readHero)

  useEffect(() => {
    const syncWithHistory = () => setSelectedHero(readHero())
    window.addEventListener('popstate', syncWithHistory)
    return () => window.removeEventListener('popstate', syncWithHistory)
  }, [])

  return {
    selectedHero,
    openHero: (hero: Hero) => {
      history.pushState({ heroId: hero.id }, '')
      setSelectedHero(hero)
    },
    // Replaces the entry, so one back press closes the view however many heroes were browsed.
    switchHero: (hero: Hero) => {
      history.replaceState({ heroId: hero.id }, '')
      setSelectedHero(hero)
    },
    closeHero: () => history.back(),
    // Moves on to the list as a new step, so back returns to the hero.
    leaveHero: () => {
      history.pushState(null, '')
      setSelectedHero(null)
    },
  }
}
