import { useEffect, useMemo, useState } from 'react'
import { CategoryFilter } from './components/CategoryFilter'
import { Header } from './components/Header'
import { HeroDetail } from './components/HeroDetail'
import { HeroGrid } from './components/HeroGrid'
import { SearchBar } from './components/SearchBar'
import { VirtueFilter } from './components/VirtueFilter'
import { categories, heroes, virtues, type Category, type Hero } from './data/heroes'

function App() {
  const [theme, setTheme] = useState<'dark' | 'light'>('dark')
  const [search, setSearch] = useState('')
  const [selectedVirtue, setSelectedVirtue] = useState('')
  const [selectedCategory, setSelectedCategory] = useState<Category | 'All'>('All')
  const [selectedHero, setSelectedHero] = useState<Hero | null>(null)

  useEffect(() => {
    if (!selectedHero) {
      document.body.classList.remove('modal-open')
      return
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedHero(null)
      }
    }

    document.body.classList.add('modal-open')
    window.addEventListener('keydown', handleKeyDown)

    return () => {
      document.body.classList.remove('modal-open')
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [selectedHero])

  const filteredHeroes = useMemo(() => {
    const query = search.trim().toLowerCase()

    return heroes.filter((hero) => {
      const searchableText = [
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
        .filter(Boolean)
        .join(' ')
        .toLowerCase()

      const matchesSearch = query.length === 0 || searchableText.includes(query)
      const matchesVirtue = selectedVirtue === '' || hero.virtues.includes(selectedVirtue)
      const matchesCategory = selectedCategory === 'All' || hero.category === selectedCategory

      return matchesSearch && matchesVirtue && matchesCategory
    })
  }, [search, selectedCategory, selectedVirtue])

  const clearFilters = () => {
    setSearch('')
    setSelectedVirtue('')
    setSelectedCategory('All')
  }

  const hasActiveFilters = search !== '' || selectedVirtue !== '' || selectedCategory !== 'All'

  return (
    <div className="app" data-theme={theme}>
      <Header theme={theme} onToggleTheme={() => setTheme((current) => (current === 'dark' ? 'light' : 'dark'))} />

      <main className="archive-shell" id="archive">
        <section className="intro-panel" aria-labelledby="archive-title">
          <h1 id="archive-title">Heroes Archive</h1>
          <p>A personal codex of virtues, role models, and hard-won lessons.</p>
        </section>

        <section className="control-panel" aria-label="Archive controls">
          <SearchBar value={search} onChange={setSearch} />
          <CategoryFilter categories={categories} selectedCategory={selectedCategory} onSelect={setSelectedCategory} />
          <VirtueFilter virtues={virtues} selectedVirtue={selectedVirtue} onSelect={setSelectedVirtue} />
          <div className="filter-footer">
            <span>{filteredHeroes.length} entries</span>
            <button type="button" onClick={clearFilters} disabled={!hasActiveFilters}>
              Clear filters
            </button>
          </div>
        </section>

        <section className="archive-layout">
          <HeroGrid heroes={filteredHeroes} selectedHero={selectedHero} onSelectHero={setSelectedHero} />
        </section>
      </main>

      {selectedHero && (
        <div className="modal-backdrop" role="presentation" onMouseDown={() => setSelectedHero(null)}>
          <div
            className="modal-dialog"
            role="dialog"
            aria-modal="true"
            aria-label={`${selectedHero.alias ? `${selectedHero.name} / ${selectedHero.alias}` : selectedHero.name} details`}
            onMouseDown={(event) => event.stopPropagation()}
          >
            <button className="modal-close" type="button" onClick={() => setSelectedHero(null)} aria-label="Close detail view">
              <span aria-hidden="true">X</span>
            </button>
            <HeroDetail hero={selectedHero} />
          </div>
        </div>
      )}
    </div>
  )
}

export default App
