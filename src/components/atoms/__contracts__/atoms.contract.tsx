import { createRef } from 'react'

import {
  Button,
  Checkbox,
  CurrencyInput,
  FormError,
  Input,
  NumberInput,
  PercentageInput,
  RadioGroup,
  ResponsiveContainer,
  Select,
  Textarea,
} from '../index'

const buttonRef = createRef<HTMLButtonElement>()
const inputRef = createRef<HTMLInputElement>()
const textareaRef = createRef<HTMLTextAreaElement>()
const selectRef = createRef<HTMLSelectElement>()
const checkboxRef = createRef<HTMLInputElement>()
const numberRef = createRef<HTMLInputElement>()
const containerRef = createRef<HTMLDivElement>()

export function AtomContract() {
  return (
    <ResponsiveContainer ref={containerRef} data-testid="atoms">
      <Button ref={buttonRef} disabled type="submit">
        Submit
      </Button>
      <Input
        ref={inputRef}
        id="name"
        label="Name"
        description="Your full name"
        error="Name is required"
        disabled
        placeholder="Ada Lovelace"
      />
      <Textarea ref={textareaRef} id="notes" aria-label="Notes" disabled />
      <Select ref={selectRef} id="country" aria-label="Country" disabled>
        <option value="pt">Portugal</option>
      </Select>
      <Checkbox ref={checkboxRef} id="terms" label="Accept terms" disabled />
      <RadioGroup
        name="size"
        options={[
          { value: 'small', label: 'Small' },
          { value: 'large', label: 'Large', disabled: true },
        ]}
        value="small"
        onChange={() => undefined}
      />
      <FormError id="name-error">Name is required</FormError>
      <NumberInput ref={numberRef} value="12.50" onChange={() => undefined} />
      <CurrencyInput value="12.50" onChange={() => undefined} />
      <PercentageInput value="50" onChange={() => undefined} />
    </ResponsiveContainer>
  )
}
