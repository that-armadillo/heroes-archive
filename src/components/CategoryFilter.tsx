import type { Category } from '../data/heroes'

type CategoryFilterProps = {
  categories: Category[]
  selectedCategory: Category | 'All'
  onSelect: (category: Category | 'All') => void
}

export function CategoryFilter({ categories, selectedCategory, onSelect }: CategoryFilterProps) {
  return (
    <section className="filter-section" aria-labelledby="category-filter-heading">
      <h2 id="category-filter-heading">Category</h2>
      <div className="segmented-control">
        {(['All', ...categories] as const).map((category) => (
          <button
            className={selectedCategory === category ? 'segment segment--active' : 'segment'}
            key={category}
            type="button"
            aria-pressed={selectedCategory === category}
            onClick={() => onSelect(category)}
          >
            {category}
          </button>
        ))}
      </div>
    </section>
  )
}
