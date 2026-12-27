import { createFileRoute } from '@tanstack/react-router'
import { Movies } from '@/app/_ui/catalogue/Catalogue'
import { catalogueSearch } from '../search'

export const Route = createFileRoute('/_authenticated/movies/')({
  validateSearch: catalogueSearch,
  component: Movies,
})
