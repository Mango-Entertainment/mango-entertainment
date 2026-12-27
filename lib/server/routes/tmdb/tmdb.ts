import { TRPCError } from '@trpc/server'
import { z } from 'zod'
import {
  router,
  publicProcedure,
  protectedProcedure,
} from '@/lib/server/trpc-server'

type Kind = 'movie' | 'tv'
const id = z.number().int().positive()
const text = z.string().trim().catch('')
const count = z.number().nonnegative().catch(0)
const title = z.object({
  id,
  title: text,
  original_title: text,
  name: text,
  original_name: text,
  release_date: text,
  first_air_date: text,
  poster_path: text,
})
const video = z.object({ id: text, key: text, site: text })
const details = title.extend({
  overview: text,
  tagline: text,
  backdrop_path: text,
  runtime: count,
  number_of_seasons: count,
  genres: z.array(z.object({ id: count, name: text })).catch([]),
  origin_country: z.array(text).catch([]),
  production_countries: z.array(z.object({ iso_3166_1: text })).catch([]),
  videos: z.object({ results: z.array(video) }).catch({ results: [] }),
})

async function fetchTmdb(path: string): Promise<unknown> {
  const response = await fetch('https://api.themoviedb.org/3/' + path, {
    headers: { Authorization: 'Bearer ' + process.env.TMDB_ACCESS_TOKEN },
    signal: AbortSignal.timeout(12_000),
  })
  if (!response.ok) {
    throw new TRPCError({
      code: response.status === 404 ? 'NOT_FOUND' : 'BAD_GATEWAY',
      message: 'Could not load this title or list from TMDB.',
    })
  }
  return response.json()
}

function displayName(item: z.infer<typeof title>) {
  return item.title || item.name || item.original_title || item.original_name
}

async function list(path: string) {
  const { results } = z
    .object({ results: z.array(title) })
    .parse(await fetchTmdb(path))
  return results.map((item) => ({
    selection_id: item.id,
    selection_title: displayName(item),
    selection_poster_path: item.poster_path,
    selection_year: (item.release_date || item.first_air_date).slice(0, 4),
  }))
}

export type SelectionCardData = Awaited<ReturnType<typeof list>>[number]
export const trendingMovies = () => list('trending/movie/day')
export const trendingSeries = () => list('trending/tv/day')

function catalogue(kind: Kind) {
  return protectedProcedure
    .input(z.object({ search: z.string() }))
    .query(async ({ input }) => {
      const data = await list(
        input.search
          ? 'search/' + kind + '?query=' + encodeURIComponent(input.search)
          : kind + '/popular?language=en-US&page=1',
      )
      return { status: 'success', results: data.length, data }
    })
}

async function lookup(kind: Kind, selectionId: number) {
  const item = details.safeParse(
    await fetchTmdb(kind + '/' + selectionId + '?append_to_response=videos'),
  )
  if (!item.success || !displayName(item.data))
    throw new TRPCError({ code: 'NOT_FOUND' })
  const data = item.data
  const countries = data.origin_country.filter(Boolean)
  if (!countries.length)
    countries.push(
      ...data.production_countries.map((c) => c.iso_3166_1).filter(Boolean),
    )
  return {
    ...data,
    title: displayName(data),
    year: (data.release_date || data.first_air_date).slice(0, 4),
    details: data.overview,
    origin_country: [...new Set(countries)],
    genres: data.genres.filter((genre) => genre.name),
    videos: {
      results: data.videos.results.filter(
        (v) => v.id && v.key && (!v.site || v.site.toLowerCase() === 'youtube'),
      ),
    },
  }
}

export type Title = Awaited<ReturnType<typeof lookup>>

export const tmdbRouter = router({
  getTrendingMovies: publicProcedure.query(trendingMovies),
  getTrendingSeries: publicProcedure.query(trendingSeries),
  getMovies: catalogue('movie'),
  getSeries: catalogue('tv'),
  getMovieDetails: protectedProcedure
    .input(z.object({ movie_id: id }))
    .query(({ input }) => lookup('movie', input.movie_id)),
  getSeriesDetails: protectedProcedure
    .input(z.object({ series_id: id }))
    .query(({ input }) => lookup('tv', input.series_id)),
})
