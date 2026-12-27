import { z } from 'zod'
import { router, protectedProcedure } from '@/lib/server/trpc-server'

const selection = z.object({
  selection_id: z.number().int().positive(),
  selection_type: z.enum(['Movie', 'TV Series']),
})

function savedTitles(selection_type: 'Movie' | 'TV Series') {
  return protectedProcedure
    .input(z.object({ search: z.string() }))
    .query(async ({ ctx, input }) => {
      const data = await ctx.prisma.bookmarks.findMany({
        where: {
          user_id: ctx.auth.userId,
          bookmarked: true,
          selection_type,
          selection_title: { contains: input.search, mode: 'insensitive' },
        },
      })
      return { status: 'success', results: data.length, data }
    })
}

export const bookmarkRouter = router({
  getBookmark: protectedProcedure.input(selection).query(({ ctx, input }) =>
    ctx.prisma.bookmarks.findFirst({
      where: { ...input, user_id: ctx.auth.userId },
      select: { bookmarked: true },
    }),
  ),
  createBookmark: protectedProcedure
    .input(
      selection.extend({
        selection_title: z.string(),
        selection_year: z.string(),
        selection_poster_path: z.string(),
      }),
    )
    .mutation(async ({ ctx, input }) => {
      const user_id = ctx.auth.userId
      const user_selection = { user_id, selection_id: input.selection_id }
      const previous = await ctx.prisma.bookmarks.findFirst({
        where: { ...user_selection, selection_type: input.selection_type },
        select: { bookmarked: true },
      })
      return ctx.prisma.bookmarks.upsert({
        where: { user_selection },
        create: { ...input, user_id, bookmarked: true },
        update: { ...input, bookmarked: !previous?.bookmarked },
      })
    }),
  getBookmarkedMovies: savedTitles('Movie'),
  getBookmarkedSeries: savedTitles('TV Series'),
})
