'use client'

import { agrandir } from '@/lib/fonts'
import { cn } from '@/lib/utils'
import gsap from 'gsap'
import { SplitText } from 'gsap/SplitText'
import { useRef } from 'react'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(SplitText)

function AnimatedTitle() {
  const titleRef = useRef<HTMLHeadingElement>(null)
  const splitRef = useRef<SplitText | null>(null)

  useGSAP(
    () => {
      if (titleRef.current) {
        splitRef.current = new SplitText(titleRef.current, { type: 'chars' })
        gsap.from(splitRef.current.chars, {
          opacity: 0,
          y: 20,
          duration: 0.5,
          stagger: 0.05,
        })
      }
    },
    { scope: titleRef },
  )

  const handleMouseEnter = () => {
    if (splitRef.current) {
      const chars = splitRef.current.chars
      // Indices to hide: 1, 2, 3, 4, 6, 7 (u, i, c, e, o, x)
      const hideIndices = [1, 2, 3, 4, 6, 7]
      const hideChars = hideIndices.map((i) => chars[i])

      gsap.to(hideChars, {
        opacity: 0,
        width: 0,
        margin: 0,
        duration: 0.4,
        ease: 'power3.inOut',
        stagger: 0.02,
      })
    }
  }

  const handleMouseLeave = () => {
    if (splitRef.current) {
      const chars = splitRef.current.chars
      const hideIndices = [1, 2, 3, 4, 6, 7]
      const hideChars = hideIndices.map((i) => chars[i])

      gsap.to(hideChars, {
        opacity: 1,
        width: 'auto',
        margin: 'auto',
        duration: 0.4,
        ease: 'power3.inOut',
        stagger: {
          each: 0.02,
          from: 'end',
        },
      })
    }
  }

  return (
    <h1
      ref={titleRef}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className={cn(
        'text-3xl font-bold mb-2 cursor-pointer select-none',
        agrandir.className,
      )}
    >
      juicebox
    </h1>
  )
}

export default AnimatedTitle
