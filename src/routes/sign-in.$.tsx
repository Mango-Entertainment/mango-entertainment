import { createFileRoute } from '@tanstack/react-router'
import { signInSearch } from '../search'
import Login from '@/app/_ui/login/Login'

export const Route = createFileRoute('/sign-in/$')({
  validateSearch: signInSearch,
  component: Login,
})
