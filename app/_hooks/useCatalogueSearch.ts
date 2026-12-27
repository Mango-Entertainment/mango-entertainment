import { useEffect, useRef, useState } from 'react'
import { useRouter, useSearch } from '@tanstack/react-router'

type SearchPath = '/movies' | '/series' | '/bookmarks'

export function useCatalogueSearch(path: SearchPath) {
  const router = useRouter()
  const query = useSearch({ strict: false, select: (params) => params.q ?? '' })
  const [search, setDraft] = useState(query)
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)
  const submitted = useRef<string | undefined>(undefined)

  // Only edits schedule navigation. Restoring a URL must never overwrite it.
  useEffect(() => {
    if (query !== submitted.current) {
      clearTimeout(timer.current)
      setDraft(query)
    }
    submitted.current = undefined
  }, [query])
  useEffect(() => () => clearTimeout(timer.current), [])

  function setSearch(value: string) {
    setDraft(value)
    clearTimeout(timer.current)
    const term = value.trim()
    if (term === query) return
    timer.current = setTimeout(
      () => {
        if (router.latestLocation.pathname !== path) return
        submitted.current = term
        void router.navigate({
          to: path,
          search: term ? { q: term } : {},
          replace: true,
          resetScroll: false,
        })
      },
      term ? 300 : 0,
    )
  }

  return { query, search, setSearch }
}
