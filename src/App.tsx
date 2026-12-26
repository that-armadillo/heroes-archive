import { useEffect, useMemo, useState } from 'react'
import { CategoryFilter } from './components/CategoryFilter'
import { Header } from './components/Header'
import { HeroDialog } from './components/HeroDialog'
import { HeroGrid } from './components/HeroGrid'
import { SearchBar } from './components/SearchBar'
import { VirtueFilter } from './components/VirtueFilter'
import { categories, heroes, virtues, type Category, type Hero, type Virtue } from './data/heroes'

// Drops case, accents and punctuation, so "spiderman" finds "Spider-Man".
const normalize = (text: string) =>
  text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[^\p{L}\p{N}\s]/gu, '')

function App() {
  const [theme, setTheme] = useState<'dark' | 'light'>(() =>
    document.documentElement.dataset.theme === 'light' ? 'light' : 'dark',
  )
  const [search, setSearch] = useState('')
  const [selectedVirtue, setSelectedVirtue] = useState<Virtue | ''>('')
  const [selectedCategory, setSelectedCategory] = useState<Category | 'All'>('All')
  const [selectedHero, setSelectedHero] = useState<Hero | null>(null)

  useEffect(() => {
    const root = document.documentElement
    root.dataset.theme = theme
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute('content', getComputedStyle(root).backgroundColor)
  }, [theme])

  const toggleTheme = () => {
    const nextTheme = theme === 'dark' ? 'light' : 'dark'
    setTheme(nextTheme)
    try {
      localStorage.setItem('theme', nextTheme)
    } catch {
      // Storage can be blocked. The theme still applies for this visit.
    }
  }

  const filteredHeroes = useMemo(() => {
    const terms = normalize(search).split(/\s+/).filter(Boolean)

    return heroes.filter((hero) => {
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

      const matchesSearch = terms.every((term) => searchableText.includes(term))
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
    <div className="app">
      <Header theme={theme} onToggleTheme={toggleTheme} />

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
            <span role="status">
              {filteredHeroes.length} {filteredHeroes.length === 1 ? 'entry' : 'entries'}
            </span>
            <button type="button" onClick={clearFilters} disabled={!hasActiveFilters}>
              Clear filters
            </button>
          </div>
        </section>

        <section className="archive-layout">
          <HeroGrid heroes={filteredHeroes} onSelectHero={setSelectedHero} />
        </section>
      </main>

      {selectedHero && <HeroDialog hero={selectedHero} onClose={() => setSelectedHero(null)} />}
    </div>
  )
}

export default App
