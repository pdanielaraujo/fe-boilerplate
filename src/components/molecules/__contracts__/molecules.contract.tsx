import { useForm } from 'react-hook-form'

import { FormField, RhfField } from '../index'
import { createFormFieldIds } from '../../../lib/forms/createFormFieldIds'

type ProfileForm = {
  email: string
  age: number
}

const ids = createFormFieldIds('profile-email')

export function MoleculeContract() {
  const form = useForm<ProfileForm>()

  return (
    <>
      <FormField
        id={ids.inputId}
        label="Email"
        description="Use your work email."
        error="Email is required"
        invalid
        required
      >
        {({ inputId, describedBy, required, invalid }) => (
          <input
            id={inputId}
            aria-describedby={describedBy}
            required={required}
            aria-required={required}
            aria-invalid={invalid}
          />
        )}
      </FormField>
      <RhfField
        control={form.control}
        name="email"
        label="Email"
        required
        render={({ field, fieldState, inputId, describedBy, required, invalid }) => (
          <input
            {...field}
            id={inputId}
            aria-describedby={describedBy}
            required={required}
            aria-required={required}
            aria-invalid={invalid}
            data-controller-invalid={fieldState.invalid}
          />
        )}
      />
      <RhfField
        control={form.control}
        // @ts-expect-error RhfField preserves the typed field-name contract.
        name="missing"
        label="Missing"
        render={() => <input />}
      />
    </>
  )
}
