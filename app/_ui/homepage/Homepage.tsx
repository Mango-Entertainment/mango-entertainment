import { useAuth } from '@clerk/react'
import { trpc } from '@/lib/server/trpc'
import TrendingSection from '@/app/_ui/components/TrendingSection'
import { Separator } from '@/components/ui/separator'

export default function Homepage() {
  const { isSignedIn } = useAuth()
  const movies = trpc.tmdb.getTrendingMovies.useQuery()
  const series = trpc.tmdb.getTrendingSeries.useQuery()
  const movieBookmarks = trpc.bookmarks.getBookmarkedMovies.useQuery(
    { search: '' },
    { enabled: !!isSignedIn },
  )
  const seriesBookmarks = trpc.bookmarks.getBookmarkedSeries.useQuery(
    { search: '' },
    { enabled: !!isSignedIn },
  )

  return (
    <div className="flex flex-col overflow-x-hidden py-4 pr-4 text-entertainment-greyish-blue lg:mt-2">
      <TrendingSection
        mediaType="TV Series"
        query={series}
        bookmarks={seriesBookmarks.data}
      />
      <Separator className="bg-gradient-to-r from-entertainment-dark-blue via-entertainment-greyish-blue to-entertainment-dark-blue" />
      <TrendingSection
        mediaType="Movie"
        query={movies}
        bookmarks={movieBookmarks.data}
      />
    </div>
  )
}
