import { forwardRef } from 'react'
import type { HTMLAttributes } from 'react'

export const ResponsiveContainer = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(
  (props, ref) => <div ref={ref} {...props} />,
)

ResponsiveContainer.displayName = 'ResponsiveContainer'
