'use client'

import { useEffect, useRef } from 'react'
import Lottie from 'lottie-react'
import gsap from 'gsap'
import successAnimation from '@/public/animations/JB2G_Lottie.json'

interface SuccessScreenProps {
  firstName: string
}

export function SuccessScreen({ firstName }: SuccessScreenProps) {
  const textRef = useRef<HTMLDivElement>(null)

  // useEffect(() => {
  //   if (textRef.current) {
  //     gsap.fromTo(
  //       textRef.current,
  //       { opacity: 0, scale: 0.95 },
  //       { opacity: 1, scale: 1, duration: 0.8, ease: 'back.out' },
  //     )
  //   }
  // }, [])

  return (
    <div className='flex flex-col items-center gap-12'>
      <div className='size-11'>
        <Lottie animationData={successAnimation} loop={true} autoplay={true} />
      </div>
      <div ref={textRef} className='text-center max-w-sm'>
        <p className='text-lg mb-2'>
          Thanks, <span className='text-primary'>{firstName}</span>! Now it's
          time to get a reality check.
        </p>
        <p className='text-lg'>This will take 2-3 minutes.</p>
      </div>
    </div>
  )
}
