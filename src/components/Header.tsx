import type { Theme } from '../useTheme'

type HeaderProps = {
  theme: Theme
  onToggleTheme: () => void
}

export function Header({ theme, onToggleTheme }: HeaderProps) {
  return (
    <header className="site-header">
      <a className="brand" href="#archive" aria-label="Heroes Archive home">
        <span className="brand-mark" aria-hidden="true">
          HA
        </span>
        <span>Heroes Archive</span>
      </a>
      <button className="theme-toggle" type="button" onClick={onToggleTheme}>
        {theme === 'dark' ? 'Light mode' : 'Dark mode'}
      </button>
    </header>
  )
}
