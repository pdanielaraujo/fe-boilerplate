import { Dialog } from '../Dialog/Dialog'
import type { DialogProps } from '../Dialog/Dialog'
import './Drawer.css'

export type DrawerProps = Omit<DialogProps, 'className'> & {
  side?: 'start' | 'end'
}

export function Drawer({ side = 'end', ...props }: DrawerProps) {
  return <Dialog {...props} className={`drawer drawer-${side}`} />
}
