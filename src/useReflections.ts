import { useMemo, useSyncExternalStore } from 'react'

// `heroId` and `need` are plain strings, so a note survives when its hero or need leaves heroes.ts.
export type Reflection = {
  id: string
  heroId: string
  need: string
  text: string
  createdAt: string
  updatedAt: string
}

export type ReflectionDraft = Pick<Reflection, 'need' | 'text'>

const STORAGE_KEY = 'reflections'

const isDate = (value: unknown): value is string => typeof value === 'string' && !Number.isNaN(Date.parse(value))

// Reads saved notes and backup files, newest first. Returns null when any part is not a reflection,
// so a wrong or damaged file is refused as a whole.
export const parseReflections = (json: string): Reflection[] | null => {
  let data: unknown
  try {
    data = JSON.parse(json)
  } catch {
    return null
  }
  if (!Array.isArray(data)) return null

  const reflections: Reflection[] = []
  for (const entry of data as (Partial<Record<keyof Reflection, unknown>> | null)[]) {
    if (
      typeof entry?.id !== 'string' ||
      typeof entry.heroId !== 'string' ||
      typeof entry.need !== 'string' ||
      typeof entry.text !== 'string' ||
      !isDate(entry.createdAt) ||
      !isDate(entry.updatedAt)
    ) {
      return null
    }
    const { id, heroId, need, text, createdAt, updatedAt } = entry
    reflections.push({ id, heroId, need, text, createdAt, updatedAt })
  }
  return reflections.sort((a, b) => Date.parse(b.createdAt) - Date.parse(a.createdAt))
}

const readStorage = () => {
  try {
    return localStorage.getItem(STORAGE_KEY) ?? '[]'
  } catch {
    return '[]'
  }
}

// Applies a change to what is in storage now, not to what this tab last rendered, so two open tabs
// do not overwrite each other. Returns false when the browser refuses to save.
const save = (change: (reflections: Reflection[]) => Reflection[]) => {
  const current = parseReflections(readStorage())
  // Unreadable notes are left alone. Saving over them would destroy them.
  if (!current) return false
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(change(current)))
  } catch {
    return false
  }
  // The browser sends this event only to other tabs.
  window.dispatchEvent(new StorageEvent('storage', { key: STORAGE_KEY }))
  return true
}

export const addReflection = (heroId: string, { need, text }: ReflectionDraft) => {
  const now = new Date().toISOString()
  return save((reflections) => [
    { id: crypto.randomUUID(), heroId, need, text, createdAt: now, updatedAt: now },
    ...reflections,
  ])
}

export const updateReflection = (id: string, { need, text }: ReflectionDraft) =>
  save((reflections) =>
    reflections.map((reflection) =>
      reflection.id === id ? { ...reflection, need, text, updatedAt: new Date().toISOString() } : reflection,
    ),
  )

export const deleteReflection = (id: string) =>
  save((reflections) => reflections.filter((reflection) => reflection.id !== id))

// Adds a backup to the saved notes. When both have the same note, the last edited one stays.
// Returns how many notes changed, or null when the browser refuses to save.
export const importReflections = (imported: Reflection[]) => {
  let changed = 0
  const saved = save((reflections) => {
    const merged = new Map(reflections.map((reflection) => [reflection.id, reflection]))
    for (const reflection of imported) {
      const existing = merged.get(reflection.id)
      if (existing && Date.parse(existing.updatedAt) >= Date.parse(reflection.updatedAt)) continue
      merged.set(reflection.id, reflection)
      changed += 1
    }
    return [...merged.values()]
  })
  return saved ? changed : null
}

const subscribe = (onChange: () => void) => {
  window.addEventListener('storage', onChange)
  return () => window.removeEventListener('storage', onChange)
}

export function useReflections() {
  const stored = useSyncExternalStore(subscribe, readStorage)
  return useMemo(() => parseReflections(stored) ?? [], [stored])
}
