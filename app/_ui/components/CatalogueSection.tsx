import type { UseQueryResult } from '@tanstack/react-query'
import SkeletonSectionComponent from './SkeletonSectionComponent'
import SelectionCards, { type SelectionCardsProps } from './SelectionCards'

type CatalogueSectionProps = {
  results: UseQueryResult<{ data: SelectionCardsProps['selections'] }, unknown>
  section: 'Movies' | 'TV Series'
  bookmarks?: SelectionCardsProps['bookmarks']
}

export default function CatalogueSection({
  results,
  section,
  bookmarks,
}: CatalogueSectionProps) {
  if (results.isLoading) return <SkeletonSectionComponent section={section} />
  if (results.isError && !results.data) {
    return (
      <div role="alert" className="ml-4 text-entertainment-pure-white">
        Couldn’t load results.
        <button
          className="ml-2 underline"
          onClick={() => void results.refetch()}
        >
          Try again
        </button>
      </div>
    )
  }
  const selections = results.data?.data
  return (
    <div className="mb-10 text-entertainment-pure-white">
      <h1 className="mb-4 ml-4 text-xl font-light md:mb-6 md:text-3xl lg:mb-8">
        {section}
      </h1>
      {selections?.length ? (
        <div className="flex flex-wrap justify-center gap-4 lg:ml-4 lg:justify-start lg:gap-8">
          <SelectionCards
            mediaType={section === 'Movies' ? 'Movie' : 'TV Series'}
            selections={selections}
            bookmarks={bookmarks}
          />
        </div>
      ) : (
        <p className="ml-4 text-center font-light opacity-75 md:mb-6 md:text-left lg:mb-8 lg:text-xl">
          No results found
        </p>
      )}
    </div>
  )
}
