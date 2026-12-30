export type LoadingIndicatorProps = {
  label?: string
}

export function LoadingIndicator({ label = 'Loading...' }: LoadingIndicatorProps) {
  return (
    <span role="status" style={{ overflowWrap: 'anywhere' }}>
      <progress aria-label={label} style={{ maxWidth: '100%' }} /> {label}
    </span>
  )
}
