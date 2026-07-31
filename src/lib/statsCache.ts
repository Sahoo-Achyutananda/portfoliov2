/** In-memory only (never localStorage/sessionStorage) - lives for the current page
 * session so re-opening a widget or re-triggering /leetcode /github reuses the last
 * fetch instead of hitting the backend again, but a hard refresh clears it. */
const cache = new Map<string, unknown>()

export function getCachedStats<T>(key: string): T | null {
  return (cache.get(key) as T | undefined) ?? null
}

export function setCachedStats<T>(key: string, data: T): void {
  cache.set(key, data)
}
