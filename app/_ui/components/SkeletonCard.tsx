import { Card, CardContent, CardFooter, CardTitle } from '@/components/ui/card'
import { Skeleton } from '@/components/ui/skeleton'

const SkeletonCard = () => {
  return (
    <Card variant="regular">
      <CardContent>
        <Skeleton className="mb-1 h-60 w-40 rounded-lg md:mb-2 md:h-[336px] md:w-56" />
      </CardContent>
      <CardFooter>
        <CardTitle className="mb-1 gap-1">
          <Skeleton className="h-5 w-32 md:h-7 md:w-56" />
        </CardTitle>
        <div className="flex items-center opacity-75">
          <Skeleton className="md:w-42 h-4 w-28 md:h-5" />
        </div>
      </CardFooter>
    </Card>
  )
}

export function SkeletonCards() {
  return Array.from({ length: 8 }, (_, index) => <SkeletonCard key={index} />)
}
