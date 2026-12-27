export function catalogueSearch(search: Record<string, unknown>): {
  q?: string
} {
  return typeof search.q === 'string' && search.q.trim()
    ? { q: search.q.trim() }
    : {}
}

export function signInSearch(input: Record<string, unknown>): {
  redirect_url?: string
} {
  return typeof input.redirect_url === 'string'
    ? { redirect_url: input.redirect_url }
    : {}
}
