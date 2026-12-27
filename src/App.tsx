import { useMemo, useRef, useState } from 'react'
import { CategoryFilter } from './components/CategoryFilter'
import { Header } from './components/Header'
import { HeroDialog } from './components/HeroDialog'
import { HeroGrid } from './components/HeroGrid'
import { NeedPicker } from './components/NeedPicker'
import { SearchBar } from './components/SearchBar'
import { VirtueFilter } from './components/VirtueFilter'
import { categories, heroes, needs, virtues, type Category, type Hero, type Need, type Virtue } from './data/heroes'
import { useSelectedHero } from './useSelectedHero'
import { useTheme } from './useTheme'

// Drops case, accents and punctuation, so "spiderman" finds "Spider-Man".
const normalize = (text: string) =>
  text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[^\p{L}\p{N}\s]/gu, '')

function App() {
  const { theme, toggleTheme } = useTheme()
  const [search, setSearch] = useState('')
  const [selectedVirtue, setSelectedVirtue] = useState<Virtue | ''>('')
  const [selectedCategory, setSelectedCategory] = useState<Category | 'All'>('All')
  const [selectedNeed, setSelectedNeed] = useState<Need | ''>('')
  const [openedFromNeed, setOpenedFromNeed] = useState(false)
  const { selectedHero, openHero, switchHero, closeHero, leaveHero } = useSelectedHero()
  const controlsRef = useRef<HTMLElement>(null)

  const { filteredHeroes, categoryCounts, virtueCounts } = useMemo(() => {
    const terms = normalize(search).split(/\s+/).filter(Boolean)

    const matchingHeroes = heroes.filter((hero) => {
      const fields = [
        hero.name,
        hero.alias,
        hero.source,
        hero.category,
        hero.primaryVirtue,
        hero.shortDescription,
        hero.lookToThemWhen,
        hero.lesson,
        ...hero.virtues,
        ...hero.strengths,
        ...hero.flaws,
      ]
      const searchableText = normalize(fields.filter(Boolean).join(' '))

      return terms.every((term) => searchableText.includes(term))
    })
    const inCategory = (category: Category | 'All') =>
      matchingHeroes.filter((hero) => category === 'All' || hero.category === category)
    const withVirtue = (list: Hero[], virtue: Virtue | '') =>
      list.filter((hero) => virtue === '' || hero.virtues.includes(virtue))

    // Each count is the number of entries that selecting the option would show.
    const heroesInCategory = inCategory(selectedCategory)
    return {
      filteredHeroes: withVirtue(heroesInCategory, selectedVirtue),
      categoryCounts: Object.fromEntries(
        (['All', ...categories] as const).map((category) => [
          category,
          withVirtue(inCategory(category), selectedVirtue).length,
        ]),
      ) as Record<Category | 'All', number>,
      virtueCounts: Object.fromEntries(
        virtues.map((virtue) => [virtue, withVirtue(heroesInCategory, virtue).length]),
      ) as Record<Virtue, number>,
    }
  }, [search, selectedCategory, selectedVirtue])

  const needHeroes = heroes.filter((hero) => selectedNeed !== '' && hero.needs.includes(selectedNeed))
  // Previous and next stay in the list that the hero was opened from.
  const browsedHeroes = openedFromNeed ? needHeroes : filteredHeroes

  const clearFilters = () => {
    setSearch('')
    setSelectedVirtue('')
    setSelectedCategory('All')
  }

  const showHeroesWithVirtue = (virtue: Virtue) => {
    setSearch('')
    setSelectedCategory('All')
    setSelectedVirtue(virtue)
    leaveHero()
    controlsRef.current?.scrollIntoView({ behavior: 'instant' })
  }

  const hasActiveFilters = search !== '' || selectedVirtue !== '' || selectedCategory !== 'All'

  return (
    <div className="app">
      <Header theme={theme} onToggleTheme={toggleTheme} />

      <main className="archive-shell" id="archive">
        <section className="intro-panel" aria-labelledby="archive-title">
          <h1 id="archive-title">Heroes Archive</h1>
          <p>A personal codex of virtues, role models, and hard-won lessons.</p>
        </section>

        <NeedPicker
          needs={needs}
          selectedNeed={selectedNeed}
          heroes={needHeroes}
          onSelect={setSelectedNeed}
          onSelectHero={(hero) => {
            setOpenedFromNeed(true)
            openHero(hero)
          }}
        />

        <section className="control-panel" aria-label="Archive controls" ref={controlsRef}>
          <SearchBar value={search} onChange={setSearch} />
          <CategoryFilter
            categories={categories}
            counts={categoryCounts}
            selectedCategory={selectedCategory}
            onSelect={setSelectedCategory}
          />
          <VirtueFilter
            virtues={virtues}
            counts={virtueCounts}
            selectedVirtue={selectedVirtue}
            onSelect={setSelectedVirtue}
          />
          <div className="filter-footer">
            <span role="status">
              {filteredHeroes.length} {filteredHeroes.length === 1 ? 'entry' : 'entries'}
            </span>
            <button type="button" onClick={clearFilters} disabled={!hasActiveFilters}>
              Clear filters
            </button>
          </div>
        </section>

        <section className="archive-layout">
          <HeroGrid
            heroes={filteredHeroes}
            onSelectHero={(hero) => {
              setOpenedFromNeed(false)
              openHero(hero)
            }}
          />
        </section>
      </main>

      {selectedHero && (
        <HeroDialog
          hero={selectedHero}
          // The forward button can reopen a hero that the current filters or need hide.
          heroes={browsedHeroes.includes(selectedHero) ? browsedHeroes : heroes}
          onClose={closeHero}
          onSwitchHero={switchHero}
          onSelectVirtue={showHeroesWithVirtue}
        />
      )}
    </div>
  )
}

export default App
