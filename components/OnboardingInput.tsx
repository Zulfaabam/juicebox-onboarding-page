'use client'

import { sohne } from '@/lib/fonts'
import { InputHTMLAttributes, forwardRef } from 'react'

interface OnboardingInputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string
  error?: string
  rightAction?: React.ReactNode
  onRightActionClick?: () => void
}

export const OnboardingInput = forwardRef<
  HTMLInputElement,
  OnboardingInputProps
>(
  (
    { label, error, rightAction, onRightActionClick, className = '', ...props },
    ref,
  ) => {
    return (
      <div className={`w-full ${sohne.className}`}>
        {label && (
          <label className='block text-sm font-medium text-foreground mb-2'>
            {label}
          </label>
        )}
        <div className='relative'>
          <input
            ref={ref}
            className={`w-full h-15 px-4 py-3 rounded-[18px] bg-transparent border border-white/60 text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-0 transition-all duration-200 input-focus ${
              rightAction ? 'pr-12' : ''
            } ${className} ${sohne.className}`}
            {...props}
          />
          {rightAction && (
            <button
              type='button'
              onClick={onRightActionClick}
              className='absolute right-2 top-1/2 -translate-y-1/2 p-2 text-muted-foreground hover:text-foreground transition-colors cursor-pointer bg-white/30 rounded-full'
            >
              {rightAction}
            </button>
          )}
        </div>
        {error && <p className='mt-2 text-sm text-destructive'>{error}</p>}
      </div>
    )
  },
)

OnboardingInput.displayName = 'OnboardingInput'
