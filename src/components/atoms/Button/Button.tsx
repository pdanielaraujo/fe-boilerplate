import { forwardRef } from 'react'
import type { ButtonHTMLAttributes } from 'react'

export const Button = forwardRef<HTMLButtonElement, ButtonHTMLAttributes<HTMLButtonElement>>(
  ({ type = 'button', ...props }, ref) => (
    <button ref={ref} type={type} {...props} />
  ),
)

Button.displayName = 'Button'
