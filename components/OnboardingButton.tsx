'use client'

import { sohne } from '@/lib/fonts'
import { OnboardingStep } from '@/types'
import * as React from 'react'
import { useRef } from 'react'

export interface OnboardingButtonProps {
  onClick?: () => void
  children: React.ReactNode
  variant?: 'primary' | 'secondary' | 'white'
  className?: string
  disabled?: boolean
}

interface ButtonConfig {
  onClick: () => void
  children: React.ReactNode
  variant: OnboardingButtonProps['variant']
}

export const getOnboardingButtonConfig = (
  step: OnboardingStep,
  walkthroughIndex: number,
  walkthroughLength: number,
  actions: {
    handleHomeStart: () => void
    handleWalkthroughNext: () => void
    handleSuccessContinue: () => void
  },
): ButtonConfig => {
  switch (step) {
    case 'home':
      return {
        onClick: actions.handleHomeStart,
        children: 'Get a reality check',
        variant: 'primary',
      }
    case 'walkthrough':
      return {
        onClick: actions.handleWalkthroughNext,
        children:
          walkthroughIndex === walkthroughLength - 1
            ? 'Get started'
            : 'Continue',
        variant:
          walkthroughIndex === walkthroughLength - 1 ? 'white' : 'secondary',
      }
    case 'success':
      return {
        onClick: actions.handleSuccessContinue,
        children: 'Continue',
        variant: 'white',
      }
    default:
      return {
        onClick: () => {},
        children: 'Continue',
        variant: 'primary',
      }
  }
}

export function OnboardingButton({
  onClick,
  children,
  variant = 'primary',
  className = '',
  disabled = false,
}: OnboardingButtonProps) {
  const buttonRef = useRef<HTMLButtonElement>(null)

  const baseClasses =
    'w-full h-15 py-3 px-4 rounded-[19px] transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed'

  const variants = {
    primary: 'bg-primary text-primary-foreground hover:bg-primary/90',
    secondary:
      'bg-transparent border border-foreground text-foreground hover:bg-foreground/10',
    white: 'bg-foreground text-background hover:bg-foreground/90',
  }

  return (
    <button
      ref={buttonRef}
      onClick={onClick}
      disabled={disabled}
      className={`cursor-pointer ${baseClasses} ${variants[variant]} ${className} ${sohne.className}`}
      aria-label={typeof children === 'string' ? children : undefined}
    >
      {children}
    </button>
  )
}
