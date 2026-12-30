import { useState } from 'react'
import { Button } from '../../components/atoms'
import { Accordion, Alert, Drawer } from '../../components/molecules'
import { Tabs } from '../../components/organisms'

export function ExampleHelp() {
  const [open, setOpen] = useState(false)

  return (
    <>
      <Button aria-haspopup="dialog" onClick={() => setOpen(true)}>Help</Button>
      <Drawer open={open} title="Example help" onClose={() => setOpen(false)}>
        <Tabs
          label="Help topics"
          items={[
            {
              id: 'form',
              label: 'Form',
              content: (
                <Accordion items={[
                  { id: 'amount', title: 'Amount', content: 'Enter zero or more, with up to two decimal places.' },
                  { id: 'percentage', title: 'Percentage', content: 'Enter a value from 0 to 100.' },
                ]} />
              ),
            },
            {
              id: 'rows',
              label: 'Rows',
              content: (
                <>
                  <Alert variant="info">Reloading the page clears your added rows.</Alert>
                  <p>Filter by name to find a row. Adding a row clears the filter and shows the last page.</p>
                </>
              ),
            },
          ]}
        />
      </Drawer>
    </>
  )
}
