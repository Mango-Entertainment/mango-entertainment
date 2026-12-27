import { useAuth } from '@clerk/react'
import { trpc } from '@/lib/server/trpc'

export default function useBookmarks() {
  const { userId } = useAuth()
  // Clerk can finish signing in before the database profile exists.
  const profile = trpc.users.getCurrent.useQuery(undefined, {
    enabled: !!userId,
    staleTime: 60_000,
  })
  const utils = trpc.useUtils()
  const { mutate } = trpc.bookmarks.createBookmark.useMutation({
    onSuccess: () => utils.bookmarks.invalidate(),
  })
  return userId && profile.data?.id === userId ? mutate : undefined
}
