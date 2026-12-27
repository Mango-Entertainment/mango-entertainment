import type { DetailsProps } from './Details'
import { Card } from '@/components/ui/card'
import useBookmarks from '@/app/_hooks/useBookmarks'
import { BookmarkButton, Poster } from './Poster'
import DetailsTabs from './DetailsTabs'

export default function DetailsPage({
  bookmarked,
  selectionData,
}: DetailsProps) {
  const toggle = useBookmarks()
  const { title, poster_path, backdrop_path } = selectionData

  return (
    <div className="p-2 md:p-4">
      <div
        className={
          backdrop_path
            ? 'w-full max-w-full bg-cover p-2 md:p-4'
            : 'mt-2 aspect-video w-full bg-slate-700 bg-cover md:mt-4 lg:mt-8'
        }
        style={
          backdrop_path
            ? {
                backgroundImage:
                  'url(https://image.tmdb.org/t/p/original' +
                  backdrop_path +
                  ')',
              }
            : undefined
        }
      >
        <div
          id="details-grid"
          className="grid grid-cols-1 gap-3 bg-entertainment-greyish-blue bg-opacity-80 p-3 backdrop-blur-lg md:aspect-video md:grid-cols-5 md:gap-6 md:p-6"
        >
          <div className="md:col-span-2">
            <Card variant="poster">
              <Poster title={title} path={poster_path} large />
              {toggle && (
                <BookmarkButton
                  title={title}
                  bookmarked={bookmarked}
                  onToggle={() =>
                    toggle({
                      selection_id: selectionData.id,
                      selection_type: selectionData.selection_type,
                      selection_title: title,
                      selection_poster_path: poster_path ?? '',
                      selection_year: selectionData.year,
                    })
                  }
                />
              )}
            </Card>
          </div>
          <DetailsTabs selectionData={selectionData} />
        </div>
      </div>
    </div>
  )
}
