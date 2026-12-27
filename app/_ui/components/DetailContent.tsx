import type { Selection } from './Details'

export default function DetailContent({
  selectionData,
}: {
  selectionData: Selection
}) {
  return (
    <div className="h-auto">
      <div className="mb-2 flex flex-row ">
        <h1 className="w-11/12  text-3xl md:w-full lg:text-4xl">
          {selectionData.title}
        </h1>
      </div>
      <p className="text-xl italic md:text-2xl">{selectionData.tagline}</p>
      <div className="my-2 flex flex-col lg:my-3">
        {selectionData.selection_type === 'Movie' ? (
          <p>Runtime: {selectionData.runtime} min</p>
        ) : (
          <p>
            {selectionData.number_of_seasons === 1
              ? '1 season'
              : `${selectionData.number_of_seasons} seasons`}
          </p>
        )}
        <p>{selectionData.genres.map((genre) => genre.name).join(', ')}</p>
        <p>
          {selectionData.origin_country.join(', ')} {selectionData.year}
        </p>
      </div>
    </div>
  )
}
