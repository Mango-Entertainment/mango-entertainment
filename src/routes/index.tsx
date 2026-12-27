import { createFileRoute } from '@tanstack/react-router'
import { createServerOnlyFn } from '@tanstack/react-start'
import { getQueryKey } from '@trpc/react-query'
import Homepage from '@/app/_ui/homepage/Homepage'
import { trpc } from '@/lib/server/trpc'
import { trendingMovies, trendingSeries } from '@/lib/server/routes/tmdb/tmdb'

const loadMovies = createServerOnlyFn(trendingMovies)
const loadSeries = createServerOnlyFn(trendingSeries)

export const Route = createFileRoute('/')({
  loader: async ({ context: { queryClient } }) => {
    if (!import.meta.env.SSR) return
    await Promise.all([
      queryClient.prefetchQuery({
        queryKey: getQueryKey(trpc.tmdb.getTrendingMovies, undefined, 'query'),
        queryFn: () => loadMovies(),
      }),
      queryClient.prefetchQuery({
        queryKey: getQueryKey(trpc.tmdb.getTrendingSeries, undefined, 'query'),
        queryFn: () => loadSeries(),
      }),
    ])
  },
  component: Homepage,
})
