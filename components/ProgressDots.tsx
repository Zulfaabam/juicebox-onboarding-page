'use client'

interface ProgressDotsProps {
  total: number
  current: number
  className?: string
}

export function ProgressDots({
  total,
  current,
  className = '',
}: ProgressDotsProps) {
  return (
    <div className={`flex gap-1.5 justify-center items-center ${className}`}>
      {Array.from({ length: total }).map((_, index) => (
        <div
          key={index}
          className={`size-1.5 rounded-full transition-all duration-300 ${
            index + 1 === current ? 'bg-primary' : 'bg-muted'
          }`}
          aria-label={`Step ${index + 1} of ${total}`}
        />
      ))}
    </div>
  )
}
