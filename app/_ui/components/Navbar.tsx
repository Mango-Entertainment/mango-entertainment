import { Link } from '@tanstack/react-router'
import { useAuth, UserButton } from '@clerk/react'

const navigation = [
  {
    to: '/',
    label: 'Home',
    path: 'M8 0H1C.4 0 0 .4 0 1v7c0 .6.4 1 1 1h7c.6 0 1-.4 1-1V1c0-.6-.4-1-1-1Zm0 11H1c-.6 0-1 .4-1 1v7c0 .6.4 1 1 1h7c.6 0 1-.4 1-1v-7c0-.6-.4-1-1-1ZM19 0h-7c-.6 0-1 .4-1 1v7c0 .6.4 1 1 1h7c.6 0 1-.4 1-1V1c0-.6-.4-1-1-1Zm0 11h-7c-.6 0-1 .4-1 1v7c0 .6.4 1 1 1h7c.6 0 1-.4 1-1v-7c0-.6-.4-1-1-1Z',
  },
  {
    to: '/movies',
    label: 'Movies',
    path: 'M16.956 0H3.044A3.044 3.044 0 0 0 0 3.044v13.912A3.044 3.044 0 0 0 3.044 20h13.912A3.044 3.044 0 0 0 20 16.956V3.044A3.044 3.044 0 0 0 16.956 0ZM4 9H2V7h2v2Zm-2 2h2v2H2v-2Zm16-2h-2V7h2v2Zm-2 2h2v2h-2v-2Zm2-8.26V4h-2V2h1.26a.74.74 0 0 1 .74.74ZM2.74 2H4v2H2V2.74A.74.74 0 0 1 2.74 2ZM2 17.26V16h2v2H2.74a.74.74 0 0 1-.74-.74Zm16 0a.74.74 0 0 1-.74.74H16v-2h2v1.26Z',
  },
  {
    to: '/series',
    label: 'TV Series',
    path: 'M20 4.481H9.08l2.7-3.278L10.22 0 7 3.909 3.78.029 2.22 1.203l2.7 3.278H0V20h20V4.481Zm-8 13.58H2V6.42h10v11.64Zm5-3.88h-2v-1.94h2v1.94Zm0-3.88h-2V8.36h2v1.94Z',
  },
  {
    to: '/bookmarks',
    label: 'Bookmarks',
    path: 'M15.387 0c.202 0 .396.04.581.119.291.115.522.295.694.542.172.247.258.52.258.82v17.038c0 .3-.086.573-.258.82a1.49 1.49 0 0 1-.694.542 1.49 1.49 0 0 1-.581.106c-.423 0-.79-.141-1.098-.423L8.46 13.959l-5.83 5.605c-.317.29-.682.436-1.097.436-.202 0-.396-.04-.581-.119a1.49 1.49 0 0 1-.694-.542A1.402 1.402 0 0 1 0 18.52V1.481c0-.3.086-.573.258-.82A1.49 1.49 0 0 1 .952.119C1.137.039 1.33 0 1.533 0h13.854Z',
  },
] as const

export default function Navbar() {
  const { isSignedIn, isLoaded } = useAuth()

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-20 grid h-14 w-full grid-cols-3 items-center bg-entertainment-semi-dark-blue md:h-16 md:w-auto lg:top-0 lg:h-screen lg:w-20 lg:grid-cols-1 lg:grid-rows-[3fr_3fr_9fr] lg:place-items-start">
      <Link
        to="/"
        className="mb-1 ml-4 h-8 w-10 md:ml-6 lg:ml-0 lg:mt-8 lg:justify-self-center"
      >
        <img
          src="/mango-logo.png"
          alt="Mango Entertainment"
          width={64}
          height={50}
        />
      </Link>
      <div className="flex content-center justify-between lg:h-full lg:w-5 lg:flex-col lg:justify-self-center">
        {isSignedIn &&
          navigation.map(({ to, label, path }) => (
            <Link
              key={to}
              to={to}
              aria-label={label}
              activeOptions={{ exact: to === '/', includeSearch: false }}
              activeProps={{ className: 'fill-entertainment-pure-white' }}
              inactiveProps={{ className: 'fill-entertainment-greyish-blue' }}
              className="w-4 hover:scale-125 md:w-5"
            >
              <svg viewBox="0 0 20 20" aria-hidden="true">
                <path d={path} />
              </svg>
            </Link>
          ))}
      </div>
      <div className="mr-4 justify-self-end lg:mb-4 lg:mr-0 lg:self-end lg:justify-self-center">
        {!isLoaded ? null : isSignedIn ? (
          <div className="pt-1">
            <UserButton />
          </div>
        ) : (
          <Link
            to="/sign-in"
            className="flex h-7 w-14 items-center justify-center rounded-md bg-entertainment-red text-center text-entertainment-pure-white md:h-8"
          >
            Login
          </Link>
        )}
      </div>
    </nav>
  )
}
