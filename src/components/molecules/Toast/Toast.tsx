import { Button } from '../../atoms'
import { Alert } from '../Alert/Alert'
import type { AlertProps } from '../Alert/Alert'
import './Toast.css'

export type ToastProps = {
  variant: AlertProps['variant']
  message: string
  onDismiss: () => void
  dismissLabel?: string
}

export function Toast({ variant, message, onDismiss, dismissLabel = 'Dismiss' }: ToastProps) {
  return (
    <div className="toast" data-variant={variant}>
      <Alert variant={variant}>{message}</Alert>
      <Button onClick={onDismiss}>{dismissLabel}</Button>
    </div>
  )
}
