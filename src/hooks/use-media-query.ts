import { useSyncExternalStore } from 'react'

export function useMediaQuery(query: string) {
  return useSyncExternalStore(
    (onChange) => {
      const mql = window.matchMedia(query)
      mql.addEventListener('change', onChange)
      return () => mql.removeEventListener('change', onChange)
    },
    () => window.matchMedia(query).matches,
    () => false,
  )
}

/** Desktop layout (web sidebar) from 1024px; below that the mobile screens are used. */
export function useIsDesktop() {
  return useMediaQuery('(min-width: 1024px)')
}
