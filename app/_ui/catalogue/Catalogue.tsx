import { trpc } from '@/lib/server/trpc'
import { useCatalogueSearch } from '@/app/_hooks/useCatalogueSearch'
import Search from '@/app/_ui/components/Search'
import CatalogueSection from '@/app/_ui/components/CatalogueSection'

// Keep the grid available for scroll restoration on Back from a title.
const searchOptions = { retry: 1, gcTime: 30 * 60_000 }

export function Movies() {
  const { query, ...input } = useCatalogueSearch('/movies')
  const movies = trpc.tmdb.getMovies.useQuery({ search: query }, searchOptions)
  const bookmarks = trpc.bookmarks.getBookmarkedMovies.useQuery({ search: '' })

  return (
    <div className="text-entertainment-greyish-blue">
      <Search {...input} />
      <CatalogueSection
        section="Movies"
        results={movies}
        bookmarks={bookmarks.data}
      />
    </div>
  )
}

export function Series() {
  const { query, ...input } = useCatalogueSearch('/series')
  const series = trpc.tmdb.getSeries.useQuery({ search: query }, searchOptions)
  const bookmarks = trpc.bookmarks.getBookmarkedSeries.useQuery({ search: '' })

  return (
    <div className="text-entertainment-greyish-blue">
      <Search {...input} />
      <CatalogueSection
        section="TV Series"
        results={series}
        bookmarks={bookmarks.data}
      />
    </div>
  )
}
