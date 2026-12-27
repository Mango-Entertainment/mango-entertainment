import type { ReactNode } from 'react'
import useEmblaCarousel from 'embla-carousel-react'
import {
  PrevButton,
  NextButton,
  usePrevNextButtons,
} from '@/components/ui/arrowbuttons'

export default function Carousel({
  className,
  children,
}: {
  className: string
  children: ReactNode
}) {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    containScroll: false,
    align: 'start',
  })
  const {
    prevBtnDisabled,
    nextBtnDisabled,
    onPrevButtonClick,
    onNextButtonClick,
  } = usePrevNextButtons(emblaApi)

  return (
    <section>
      <div className="overflow-hidden" ref={emblaRef}>
        <div className={className}>{children}</div>
      </div>
      <div className="ml-auto grid w-24 grid-cols-2 gap-1 md:mr-4">
        <PrevButton
          aria-label="Previous"
          onClick={onPrevButtonClick}
          disabled={prevBtnDisabled}
        />
        <NextButton
          aria-label="Next"
          onClick={onNextButtonClick}
          disabled={nextBtnDisabled}
        />
      </div>
    </section>
  )
}
