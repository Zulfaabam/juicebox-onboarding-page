'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import Image from 'next/image'

interface GradientHexagonProps {
  animate?: boolean
  size?: 'large' | 'medium' | 'small'
  className?: string
}

export function GradientHexagon({
  animate = true,
  size = 'large',
  className = '',
}: GradientHexagonProps) {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!animate || !containerRef.current) return

    // Floating animation
    gsap.to(containerRef.current, {
      y: 20,
      duration: 3,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut',
    })

    // Light rotation
    gsap.to(containerRef.current, {
      rotation: 5,
      duration: 8,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut',
    })
  }, [animate])

  return (
    <div ref={containerRef} className={`relative size-72 ${className}`}>
      <Image
        src={size === 'small' ? '/small-hexagon.svg' : '/hexagon.svg'}
        alt='Gradient hexagon'
        fill
        className='object-contain rotate-180'
        priority
      />
    </div>
  )
}
