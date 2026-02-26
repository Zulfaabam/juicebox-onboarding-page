import { RefObject } from 'react'
import { cn } from '@/lib/utils'
import { bagoss } from '@/lib/fonts'
import { ProgressDots } from '../ProgressDots'
import { WALKTHROUGH_CONTENT } from '@/lib/onboarding-constants'

interface WalkthroughStepProps {
  sliderRef: RefObject<HTMLDivElement | null>
  walkthroughIndex: number
}

export function WalkthroughStep({
  sliderRef,
  walkthroughIndex,
}: WalkthroughStepProps) {
  return (
    <div className='flex flex-col items-center justify-between gap-8 w-full overflow-hidden'>
      <div className='w-full max-w-sm overflow-hidden'>
        <div ref={sliderRef} className='flex'>
          {WALKTHROUGH_CONTENT.map((content, idx) => (
            <div
              key={idx}
              className={cn(
                'w-full shrink-0 text-center px-4',
                bagoss.className,
              )}
            >
              <p className='text-[22px] leading-relaxed mb-2'>
                {content.title}
              </p>
            </div>
          ))}
        </div>
      </div>
      <ProgressDots total={3} current={walkthroughIndex + 1} />
    </div>
  )
}
