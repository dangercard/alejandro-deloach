import { useCallback, useEffect, useState } from 'react'

// Keeps the current view in the URL hash (#work, #about, ...) so views can be linked and
// the browser back button works, without adding a router dependency.
export function useHashView<T extends string>(views: readonly T[], fallback: T) {
  const read = useCallback((): T => {
    const h = window.location.hash.slice(1) as T
    return views.includes(h) ? h : fallback
  }, [views, fallback])

  const [view, setView] = useState<T>(read)

  useEffect(() => {
    const onChange = () => setView(read())
    window.addEventListener('hashchange', onChange)
    return () => window.removeEventListener('hashchange', onChange)
  }, [read])

  const go = useCallback((next: T) => {
    window.location.hash = next
  }, [])

  return [view, go] as const
}
