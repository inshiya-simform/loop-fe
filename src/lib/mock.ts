/** Simulated network latency for the built-in mock API. */
export function delay(ms = 250) {
  return new Promise<void>((resolve) => setTimeout(resolve, ms))
}

export function initialsOf(name: string) {
  const parts = name.trim().split(/\s+/).filter(Boolean)
  if (parts.length === 0) return '?'
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase()
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase()
}

const compact = new Intl.NumberFormat('en', { notation: 'compact', maximumFractionDigits: 1 })

/** 12400 → "12.4k", 318 → "318" (matches the design's counters). */
export function formatCount(n: number) {
  return n >= 1000 ? compact.format(n).toLowerCase() : String(n)
}
