import type { UseQueryResult } from '@tanstack/react-query'
import SelectionCards, { type SelectionCardsProps } from './SelectionCards'
import Carousel from './Carousel'
import { SkeletonCards } from './SkeletonCard'

type TrendingSectionProps = Omit<SelectionCardsProps, 'selections'> & {
  query: UseQueryResult<SelectionCardsProps['selections'], unknown>
}

export default function TrendingSection({
  mediaType,
  query,
  bookmarks,
}: TrendingSectionProps) {
  return (
    <div className="ml-4 text-entertainment-pure-white">
      <h1 className="mb-4 text-xl font-light md:mb-6 md:text-3xl">
        {mediaType === 'Movie' ? 'Trending Movies' : 'Trending Series'}
      </h1>
      {query.isError && !query.data ? (
        <p role="alert">
          Couldn’t load results.
          <button
            className="ml-2 underline"
            onClick={() => void query.refetch()}
          >
            Try again
          </button>
        </p>
      ) : query.data?.length === 0 ? (
        <p className="text-center font-light opacity-75 lg:text-xl">
          No results found
        </p>
      ) : (
        <Carousel className="mb-2 flex w-max touch-pan-y gap-4 md:gap-6">
          {query.data ? (
            <SelectionCards
              selections={query.data}
              mediaType={mediaType}
              bookmarks={bookmarks}
            />
          ) : (
            <SkeletonCards />
          )}
        </Carousel>
      )}
    </div>
  )
}
