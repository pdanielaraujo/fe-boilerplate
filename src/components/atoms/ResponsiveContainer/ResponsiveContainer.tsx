import { forwardRef } from 'react'
import type { HTMLAttributes } from 'react'

import './ResponsiveContainer.css'

export const ResponsiveContainer = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
      className={['responsive-container', className].filter(Boolean).join(' ')}
      {...props}
    />
  ),
)

ResponsiveContainer.displayName = 'ResponsiveContainer'
