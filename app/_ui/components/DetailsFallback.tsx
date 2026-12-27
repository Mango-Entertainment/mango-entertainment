import { Link } from '@tanstack/react-router'

export type DetailsFallbackState = 'not-found' | 'error' | 'unauthorized'

export interface DetailsFallbackProps {
  mediaType: 'Movie' | 'TV Series'
  state: DetailsFallbackState
  detailId?: string
  onRetry?: () => void
  isRetrying?: boolean
}

const DetailsFallback = ({
  mediaType,
  state,
  detailId,
  onRetry,
  isRetrying = false,
}: DetailsFallbackProps) => {
  const isMovie = mediaType === 'Movie'
  const mediaLabel = isMovie ? 'movie' : 'TV series'
  const catalogueHref = isMovie ? '/movies' : '/series'
  const catalogueLabel = isMovie ? 'Back to Movies' : 'Back to TV Series'
  const heading =
    state === 'not-found'
      ? isMovie
        ? 'Movie not found'
        : 'TV series not found'
      : state === 'unauthorized'
        ? 'Sign in to view details'
        : isMovie
          ? 'Unable to load movie'
          : 'Unable to load TV series'

  const description =
    state === 'not-found'
      ? `We couldn't find details for this ${mediaLabel}. It may have been removed from the catalogue or the link may be out of date.`
      : state === 'unauthorized'
        ? `Sign in to view details for this ${mediaLabel}, or return to the catalogue.`
        : `Something went wrong while loading this ${mediaLabel}. Please try again or return to the catalogue.`

  const primaryActionClass =
    'inline-flex items-center justify-center rounded-md bg-entertainment-red px-4 py-2 text-sm font-medium text-entertainment-pure-white transition-colors hover:bg-entertainment-red/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-entertainment-pure-white disabled:pointer-events-none disabled:opacity-60'
  const secondaryActionClass =
    'inline-flex items-center justify-center rounded-md border border-entertainment-greyish-blue bg-entertainment-dark-blue px-4 py-2 text-sm font-medium text-entertainment-pure-white transition-colors hover:bg-entertainment-greyish-blue/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-entertainment-pure-white'

  return (
    <div className="p-4 md:p-8">
      <section
        role={state === 'not-found' ? 'status' : 'alert'}
        aria-live="polite"
        className="mx-auto mt-6 max-w-2xl rounded-xl border border-entertainment-greyish-blue/40 bg-entertainment-semi-dark-blue p-6 text-entertainment-pure-white shadow-lg md:mt-12 md:p-8"
      >
        <p className="text-xs font-medium uppercase tracking-wider text-entertainment-red">
          {mediaType}
        </p>
        <h1 className="mt-2 text-2xl font-medium md:text-3xl">{heading}</h1>
        <p className="mt-3 text-base font-light text-entertainment-pure-white/80">
          {description}
        </p>
        {detailId ? (
          <p className="mt-3 text-xs text-entertainment-greyish-blue">
            Requested ID: {detailId}
          </p>
        ) : null}
        <div className="mt-6 flex flex-wrap items-center gap-3">
          {state === 'error' && onRetry ? (
            <button
              type="button"
              onClick={onRetry}
              disabled={isRetrying}
              className={primaryActionClass}
            >
              {isRetrying ? 'Retrying...' : 'Try again'}
            </button>
          ) : null}
          {state === 'unauthorized' ? (
            <Link to="/sign-in" className={primaryActionClass}>
              Sign in
            </Link>
          ) : null}
          <Link
            to={catalogueHref}
            className={
              state === 'not-found' ? primaryActionClass : secondaryActionClass
            }
          >
            {catalogueLabel}
          </Link>
          <Link to="/" className={secondaryActionClass}>
            Back to Home
          </Link>
        </div>
      </section>
    </div>
  )
}

export default DetailsFallback
