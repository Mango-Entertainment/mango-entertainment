import { createFileRoute } from '@tanstack/react-router'
import Signup from '@/app/_ui/signup/Signup'

export const Route = createFileRoute('/sign-up/$')({
  component: Signup,
})
