import { trpc } from '@/lib/server/trpc'
import { useCatalogueSearch } from '@/app/_hooks/useCatalogueSearch'
import CatalogueSection from '@/app/_ui/components/CatalogueSection'
import Search from '@/app/_ui/components/Search'

export default function Bookmarks() {
  const { query, ...input } = useCatalogueSearch('/bookmarks')
  const movies = trpc.bookmarks.getBookmarkedMovies.useQuery({ search: query })
  const series = trpc.bookmarks.getBookmarkedSeries.useQuery({ search: query })

  return (
    <div className="text-entertainment-greyish-blue">
      <Search {...input} />
      <CatalogueSection
        section="Movies"
        results={movies}
        bookmarks={movies.data}
      />
      <CatalogueSection
        section="TV Series"
        results={series}
        bookmarks={series.data}
      />
    </div>
  )
}
