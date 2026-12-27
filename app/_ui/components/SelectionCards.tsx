import { Link } from '@tanstack/react-router'
import {
  Card,
  CardDescription,
  CardFooter,
  CardTitle,
} from '@/components/ui/card'
import type { SelectionCardData } from '@/lib/server/routes/tmdb/tmdb'
import useBookmarks from '@/app/_hooks/useBookmarks'
import { BookmarkButton, Poster } from './Poster'

export type SelectionCardsProps = {
  selections: SelectionCardData[]
  mediaType: 'Movie' | 'TV Series'
  bookmarks?: { data: { selection_id: number; bookmarked: boolean }[] }
}

export default function SelectionCards({
  selections,
  mediaType,
  bookmarks,
}: SelectionCardsProps) {
  const toggle = useBookmarks()
  const saved = new Set(
    bookmarks?.data.filter((b) => b.bookmarked).map((b) => b.selection_id),
  )
  const to = mediaType === 'Movie' ? '/movies/$details' : '/series/$details'

  return selections.map(
    ({
      selection_id,
      selection_title,
      selection_poster_path,
      selection_year,
    }) =>
      selection_title && (
        <Card key={selection_id} variant="selection">
          <Link
            to={to}
            params={{ details: String(selection_id) }}
            className="block"
          >
            <Poster title={selection_title} path={selection_poster_path} />
            <CardFooter className="w-40 pt-2 md:w-56">
              <CardTitle className="text-wrap md:text-lg">
                {selection_title}
              </CardTitle>
              <CardDescription className="text-xs md:text-sm">
                {selection_year}
              </CardDescription>
            </CardFooter>
          </Link>
          {toggle && (
            <BookmarkButton
              title={selection_title}
              bookmarked={saved.has(selection_id)}
              onToggle={() =>
                toggle({
                  selection_id,
                  selection_type: mediaType,
                  selection_title,
                  selection_poster_path: selection_poster_path ?? '',
                  selection_year,
                })
              }
            />
          )}
        </Card>
      ),
  )
}
