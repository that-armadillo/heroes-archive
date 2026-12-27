import type { Theme } from '../useTheme'

type HeaderProps = {
  theme: Theme
  onToggleTheme: () => void
  journalOpen: boolean
  onToggleJournal: () => void
}

export function Header({ theme, onToggleTheme, journalOpen, onToggleJournal }: HeaderProps) {
  return (
    <header className="site-header">
      <a className="brand" href="#archive" aria-label="Heroes Archive home">
        <span className="brand-mark" aria-hidden="true">
          HA
        </span>
        <span className="brand__name">Heroes Archive</span>
      </a>
      <div className="site-header__actions">
        <button className="pill-button" type="button" onClick={onToggleJournal}>
          {journalOpen ? 'Archive' : 'Journal'}
        </button>
        <button className="pill-button" type="button" onClick={onToggleTheme}>
          {theme === 'dark' ? 'Light mode' : 'Dark mode'}
        </button>
      </div>
    </header>
  )
}
