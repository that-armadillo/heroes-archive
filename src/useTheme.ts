import { useEffect, useState, useSyncExternalStore } from 'react'

export type Theme = 'dark' | 'light'

const deviceLight = window.matchMedia('(prefers-color-scheme: light)')

const subscribe = (onChange: () => void) => {
  deviceLight.addEventListener('change', onChange)
  return () => deviceLight.removeEventListener('change', onChange)
}

const getDeviceTheme = (): Theme => (deviceLight.matches ? 'light' : 'dark')

const readSavedTheme = (): Theme | null => {
  try {
    const saved = localStorage.getItem('theme')
    return saved === 'dark' || saved === 'light' ? saved : null
  } catch {
    return null
  }
}

// Follows the device. The toggle saves a choice only when it differs from the device,
// so toggling back returns to following it. index.html applies the same rule before first paint.
export function useTheme() {
  const deviceTheme = useSyncExternalStore(subscribe, getDeviceTheme)
  const [savedTheme, setSavedTheme] = useState(readSavedTheme)
  const theme = savedTheme ?? deviceTheme

  useEffect(() => {
    const root = document.documentElement
    root.dataset.theme = theme
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute('content', getComputedStyle(root).backgroundColor)
  }, [theme])

  const toggleTheme = () => {
    const nextTheme = theme === 'dark' ? 'light' : 'dark'
    const nextSaved = nextTheme === deviceTheme ? null : nextTheme
    setSavedTheme(nextSaved)
    try {
      if (nextSaved) localStorage.setItem('theme', nextSaved)
      else localStorage.removeItem('theme')
    } catch {
      // Storage can be blocked. The theme still applies for this visit.
    }
  }

  return { theme, toggleTheme }
}
