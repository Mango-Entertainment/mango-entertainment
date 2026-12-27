import { AspectRatio } from '@/components/ui/aspect-ratio'

const posterBase = 'https://image.tmdb.org/t/p/'

export function Poster({
  title,
  path,
  large = false,
}: {
  title: string
  path: string
  large?: boolean
}) {
  return (
    <AspectRatio
      ratio={2 / 3}
      className={
        large
          ? 'rounded-lg bg-white/20'
          : path
            ? undefined
            : 'bg-entertainment-semi-dark-blue'
      }
    >
      {path ? (
        <picture>
          {large && (
            <source
              media="(min-width: 1024px)"
              srcSet={posterBase + 'w780' + path}
            />
          )}
          <source
            media="(min-width: 768px)"
            srcSet={posterBase + (large ? 'w500' : 'w342') + path}
          />
          <img
            src={posterBase + (large ? 'w342' : 'w185') + path}
            alt={title + ' poster'}
            className="w-full rounded-lg"
          />
        </picture>
      ) : (
        <div className="h-full w-full content-center">
          <div className="bg-entertainment-pure-white p-2 text-center text-xl text-entertainment-greyish-blue">
            No image available
          </div>
        </div>
      )}
    </AspectRatio>
  )
}

export function BookmarkButton({
  title,
  bookmarked,
  onToggle,
}: {
  title: string
  bookmarked: boolean
  onToggle: () => void
}) {
  return (
    <button
      type="button"
      aria-label={'Bookmark ' + title}
      aria-pressed={bookmarked}
      onClick={onToggle}
      className="absolute right-0 top-0 z-10 h-12 w-12 origin-center p-2 transition-transform duration-500 hover:scale-125 md:p-3 md:hover:scale-150"
    >
      <img
        src={
          bookmarked ? '/icon-bookmark-full.svg' : '/icon-bookmark-empty.svg'
        }
        height={32}
        width={32}
        alt=""
      />
    </button>
  )
}
