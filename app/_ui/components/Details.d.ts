import type { Title } from '@/lib/server/routes/tmdb/tmdb'

export type Selection = Title & { selection_type: 'Movie' | 'TV Series' }

export type DetailsProps = {
  bookmarked: boolean
  selectionData: Selection
}
