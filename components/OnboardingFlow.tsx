'use client'

import { useState, useEffect, useRef } from 'react'
import gsap from 'gsap'
import { GradientHexagon } from './GradientHexagon'
import { OnboardingButton, getOnboardingButtonConfig } from './OnboardingButton'
import { OnboardingInput } from './OnboardingInput'
import { SuccessScreen } from './SuccessScreen'
import { ArrowLeft, RefreshCcw, ArrowUp } from 'lucide-react'
import { agrandir, sohne, bagoss } from '@/lib/fonts'
import { cn } from '@/lib/utils'
import { useGSAP } from '@gsap/react'
import { WALKTHROUGH_CONTENT } from '@/lib/onboarding-constants'
import { HomeStep } from './onboarding/HomeStep'
import { WalkthroughStep } from './onboarding/WalkthroughStep'
import { FormNameStep } from './onboarding/FormNameStep'
import { FormEmailStep } from './onboarding/FormEmailStep'
import { OnboardingStep } from '@/types'
import AnimatedTitle from './AnimatedTitle'

gsap.registerPlugin(useGSAP)

type Step = OnboardingStep

interface FormData {
  firstName: string
  email: string
}

export function OnboardingFlow() {
  const [currentStep, setCurrentStep] = useState<Step>('home')
  const [walkthroughIndex, setWalkthroughIndex] = useState(0)
  const [formData, setFormData] = useState<FormData>({
    firstName: '',
    email: '',
  })
  const [hexagonSize, setHexagonSize] = useState<'large' | 'medium' | 'small'>(
    'large',
  )
  const screenRef = useRef<HTMLDivElement>(null)
  const hexagonRef = useRef<HTMLDivElement>(null)
  const sliderRef = useRef<HTMLDivElement>(null)
  const stepContainerRef = useRef<HTMLDivElement>(null)

  // Animate screen on mount
  useEffect(() => {
    if (!hexagonRef.current) return

    gsap.fromTo(
      hexagonRef.current,
      {
        opacity: 0,
      },
      {
        opacity: 1,
        duration: 0.6,
        ease: 'power2.inOut',
      },
    )
  }, [])

  // Animate step transitions
  useEffect(() => {
    if (!hexagonRef.current) return

    const sizeScale = {
      large: 1,
      medium: 0.65,
      small: 0.14,
    }

    gsap.to(hexagonRef.current, {
      scale: sizeScale[hexagonSize],
      y: hexagonSize === 'small' ? -121 : 0,
      duration: 0.6,
      ease: 'power2.inOut',
    })

    if (!stepContainerRef.current) return

    gsap.fromTo(
      stepContainerRef.current,
      {
        y: currentStep === 'form-email' ? -245 : 0,
        opacity: currentStep === 'home' ? 0 : 0.6,
      },
      {
        y:
          currentStep === 'form-name' || currentStep === 'form-email'
            ? -245
            : 0,
        opacity: 1,
        duration: 0.6,
        ease: 'power2.inOut',
      },
    )
  }, [hexagonSize, currentStep])

  // Animate slider position
  useEffect(() => {
    if (sliderRef.current && currentStep.includes('walkthrough')) {
      gsap.to(sliderRef.current, {
        xPercent: -walkthroughIndex * 100,
        duration: 0.6,
        ease: 'power3.inOut',
      })
    }
  }, [walkthroughIndex, currentStep])

  const handleHomeStart = () => {
    setCurrentStep('walkthrough')
    setHexagonSize('medium')
    setWalkthroughIndex(0)
  }

  const handleWalkthroughNext = () => {
    if (walkthroughIndex < WALKTHROUGH_CONTENT.length - 1) {
      setWalkthroughIndex(walkthroughIndex + 1)
    } else {
      setCurrentStep('form-name')
      setHexagonSize('small')
    }
  }

  const handleFormNameNext = () => {
    if (formData.firstName.trim()) {
      setCurrentStep('form-email')
    }
  }

  const handleFormEmailSubmit = () => {
    if (formData.email.trim()) {
      setCurrentStep('success')
    }
  }

  const handleBack = () => {
    switch (currentStep) {
      case 'walkthrough':
        if (walkthroughIndex > 0) {
          setWalkthroughIndex(walkthroughIndex - 1)
        } else {
          setCurrentStep('home')
          setHexagonSize('large')
        }
        break
      case 'form-name':
        setCurrentStep('walkthrough')
        setHexagonSize('medium')
        setWalkthroughIndex(WALKTHROUGH_CONTENT.length - 1)
        break
      case 'form-email':
        setCurrentStep('form-name')
        setHexagonSize('small')
        break
      case 'success':
        setCurrentStep('form-email')
        setHexagonSize('small')
        break
      default:
        break
    }
  }

  const handleReset = () => {
    setFormData({ firstName: '', email: '' })
    setWalkthroughIndex(0)
    setCurrentStep('home')
    setHexagonSize('large')
  }

  const updateFormData = (field: keyof FormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const renderStep = () => {
    switch (currentStep) {
      case 'home':
        return <HomeStep />
      case 'walkthrough':
        return (
          <WalkthroughStep
            sliderRef={sliderRef}
            walkthroughIndex={walkthroughIndex}
          />
        )
      case 'form-name':
        return <FormNameStep />
      case 'form-email':
        return <FormEmailStep />
      case 'success':
        return <SuccessScreen firstName={formData.firstName} />
      default:
        return null
    }
  }

  const { children: buttonLabel, ...buttonProps } = getOnboardingButtonConfig(
    currentStep,
    walkthroughIndex,
    WALKTHROUGH_CONTENT.length,
    {
      handleHomeStart,
      handleWalkthroughNext,
      handleSuccessContinue: () => {
        setCurrentStep('home')
        setHexagonSize('large')
        setFormData({ firstName: '', email: '' })
      },
    },
  )

  return (
    <div ref={screenRef} className='w-full'>
      <div
        className={`w-full min-h-screen onboarding-container text-foreground flex items-center justify-center p-4`}
      >
        <div className='w-full max-w-md flex flex-col gap-8 min-h-[calc(100dvh-4rem)]'>
          <div className='text-center flex justify-between items-center'>
            <button
              onClick={handleBack}
              className={cn(
                'transition-opacity duration-200 bg-white/5 rounded-full p-3 cursor-pointer',
                {
                  'opacity-0 pointer-events-none': currentStep === 'home',
                },
              )}
            >
              <ArrowLeft />
            </button>
            <AnimatedTitle />
            <button
              onClick={handleReset}
              className='bg-white/5 rounded-full p-3 cursor-pointer'
            >
              <RefreshCcw />
            </button>
          </div>
          <div className='space-y-12'>
            <div
              ref={hexagonRef}
              className={cn('relative flex justify-center w-full', {
                hidden: currentStep === 'success',
              })}
            >
              <GradientHexagon animate={false} size={hexagonSize} />
              <div
                className={cn(
                  'absolute inset-0 text-xs text-foreground flex flex-col justify-between *:not-odd:text-right',
                  sohne.className,
                  {
                    hidden: currentStep !== 'home',
                  },
                )}
              >
                <p>WA businesses feel confident about future growth</p>
                <p>AI cant replace creativity</p>
                <p>Sales measure true success</p>
                <p>Human connection drives WA business</p>
                <p className='max-w-3/5'>
                  The primary barrier to digital transformation is financial
                  investment
                </p>
              </div>
            </div>
            <div
              ref={stepContainerRef}
              className={cn('w-full h-52', bagoss.className)}
            >
              {renderStep()}
            </div>
          </div>
          <div className='mt-auto'>
            <OnboardingButton
              {...buttonProps}
              className={cn('', {
                hidden:
                  currentStep === 'form-name' || currentStep === 'form-email',
              })}
            >
              {buttonLabel}
            </OnboardingButton>
            {currentStep === 'form-name' && (
              <OnboardingInput
                type='text'
                placeholder='First name'
                value={formData.firstName}
                onChange={(e) => updateFormData('firstName', e.target.value)}
                autoFocus
                rightAction={
                  formData.firstName.trim() ? <ArrowUp size={20} /> : null
                }
                onRightActionClick={handleFormNameNext}
              />
            )}
            {currentStep === 'form-email' && (
              <OnboardingInput
                type='email'
                placeholder='Email address'
                value={formData.email}
                onChange={(e) => updateFormData('email', e.target.value)}
                autoFocus
                rightAction={
                  formData.email.trim() ? <ArrowUp size={20} /> : null
                }
                onRightActionClick={handleFormEmailSubmit}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
