import { z } from 'zod'
import { router, protectedProcedure } from '@/lib/server/trpc-server'

export const userRouter = router({
  getCurrent: protectedProcedure.query(({ ctx }) =>
    ctx.prisma.user.findUnique({ where: { id: ctx.auth.userId } }),
  ),
  create: protectedProcedure
    .input(
      z.object({
        firstName: z.string(),
        lastName: z.string(),
        email: z.string().email(),
      }),
    )
    .mutation(({ ctx, input }) => {
      const id = ctx.auth.userId
      return ctx.prisma.user.upsert({
        where: { id },
        create: { id, ...input },
        update: {},
      })
    }),
})
