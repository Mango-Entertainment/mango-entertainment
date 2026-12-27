import { initTRPC, TRPCError } from '@trpc/server'
import superjson from 'superjson'
import prisma from '@/prisma/prisma.db'

const t = initTRPC
  .context<{ userId: string | null }>()
  .create({ transformer: superjson })

export const router = t.router
export const publicProcedure = t.procedure
export const protectedProcedure = t.procedure.use(({ next, ctx }) => {
  if (!ctx.userId) throw new TRPCError({ code: 'UNAUTHORIZED' })
  return next({ ctx: { prisma, auth: { userId: ctx.userId } } })
})
