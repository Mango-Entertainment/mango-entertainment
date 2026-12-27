import { userRouter } from '@/lib/server/routes/users/users'
import { router } from '@/lib/server/trpc-server'
import { bookmarkRouter } from '@/lib/server/routes/bookmarks/bookmarks'
import { tmdbRouter } from '@/lib/server/routes/tmdb/tmdb'

export const appRouter = router({
  users: userRouter,
  bookmarks: bookmarkRouter,
  tmdb: tmdbRouter,
})

export type AppRouter = typeof appRouter
