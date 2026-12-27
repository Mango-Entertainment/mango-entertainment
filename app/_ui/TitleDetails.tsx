import { trpc } from '@/lib/server/trpc'
import SkeletonDetails from './components/SkeletonDetails'
import DetailsPage from './components/DetailsPage'
import DetailsFallback from './components/DetailsFallback'

type Props = { mediaType: 'Movie' | 'TV Series'; detailId: string }

function retry(attempt: number, error: { data?: { code: string } | null }) {
  return (
    attempt < 1 &&
    !['UNAUTHORIZED', 'BAD_REQUEST', 'NOT_FOUND'].includes(
      error.data?.code ?? '',
    )
  )
}

export default function TitleDetails({ mediaType, detailId }: Props) {
  const id = Number(detailId)
  const valid = /^\d+$/.test(detailId) && Number.isSafeInteger(id) && id > 0
  const isMovie = mediaType === 'Movie'
  const movie = trpc.tmdb.getMovieDetails.useQuery(
    { movie_id: id },
    { enabled: valid && isMovie, retry },
  )
  const series = trpc.tmdb.getSeriesDetails.useQuery(
    { series_id: id },
    { enabled: valid && !isMovie, retry },
  )
  const query = isMovie ? movie : series
  const bookmark = trpc.bookmarks.getBookmark.useQuery(
    { selection_id: id, selection_type: mediaType },
    { enabled: valid },
  )

  if (!valid)
    return (
      <DetailsFallback
        mediaType={mediaType}
        detailId={detailId}
        state="not-found"
      />
    )
  if (query.isPending) return <SkeletonDetails />
  if (query.isError) {
    const code = query.error.data?.code
    return (
      <DetailsFallback
        mediaType={mediaType}
        detailId={detailId}
        state={
          code === 'UNAUTHORIZED'
            ? 'unauthorized'
            : code === 'NOT_FOUND'
              ? 'not-found'
              : 'error'
        }
        onRetry={() => void query.refetch()}
        isRetrying={query.isFetching}
      />
    )
  }
  return (
    <DetailsPage
      bookmarked={bookmark.data?.bookmarked ?? false}
      selectionData={{ ...query.data, selection_type: mediaType }}
    />
  )
}
