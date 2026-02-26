import { cn } from '@/lib/utils'
import { bagoss } from '@/lib/fonts'

export function HomeStep() {
  return (
    <div className='text-center'>
      <p className={cn('text-3xl leading-relaxed', bagoss.className)}>
        Compare your thoughts on{' '}
        <span className='bg-[linear-gradient(90deg,#FABBFF_0%,#B179FF_35%,#6DDDFF_83%)] bg-clip-text text-transparent'>
          technology
        </span>{' '}
        with current industry opinions.
      </p>
    </div>
  )
}
