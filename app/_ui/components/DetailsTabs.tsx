import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { cx } from 'class-variance-authority'
import type { Selection } from './Details'
import DetailContent from './DetailContent'
import Carousel from './Carousel'

export default function DetailsTabs({
  selectionData,
}: {
  selectionData: Selection
}) {
  const { poster_path, details, videos } = selectionData
  return (
    <div
      className={cx(
        'relative h-full max-w-full md:col-span-3 md:col-start-3 md:w-full lg:place-content-stretch',
        !poster_path && 'mt-4',
      )}
    >
      <Tabs defaultValue="details">
        <div className="flex justify-center md:justify-start">
          <TabsList className="mb-1 md:mb-2">
            <TabsTrigger value="details">Details</TabsTrigger>
            <TabsTrigger value="description">Description</TabsTrigger>
            <TabsTrigger value="videos">Videos</TabsTrigger>
          </TabsList>
        </div>
        <TabsContent value="details">
          <DetailContent selectionData={selectionData} />
        </TabsContent>
        <TabsContent value="description">
          <p className="text-lg lg:text-xl">
            {details || 'No description available'}
          </p>
        </TabsContent>
        <TabsContent value="videos">
          {videos.results.length ? (
            <Carousel className="mb-2 flex touch-pan-y touch-pinch-zoom gap-4">
              {videos.results.map((video, index) => (
                <div key={video.id} className="min-w-0 flex-[1_0_100%]">
                  <iframe
                    title={selectionData.title + ' video ' + (index + 1)}
                    className="aspect-video w-full rounded-xl"
                    src={'https://www.youtube.com/embed/' + video.key}
                    allowFullScreen
                  />
                </div>
              ))}
            </Carousel>
          ) : (
            <p className="text-lg lg:text-xl">No videos available</p>
          )}
        </TabsContent>
      </Tabs>
    </div>
  )
}
