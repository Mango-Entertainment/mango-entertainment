import { createFileRoute } from '@tanstack/react-router'
import Bookmarks from '@/app/_ui/bookmarkpage/Bookmarks'
import { catalogueSearch } from '../search'

export const Route = createFileRoute('/_authenticated/bookmarks/')({
  validateSearch: catalogueSearch,
  component: Bookmarks,
})
