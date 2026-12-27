import { createFileRoute } from '@tanstack/react-router'
import { Series } from '@/app/_ui/catalogue/Catalogue'
import { catalogueSearch } from '../search'

export const Route = createFileRoute('/_authenticated/series/')({
  validateSearch: catalogueSearch,
  component: Series,
})
