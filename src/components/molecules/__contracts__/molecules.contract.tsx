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
        required
      >
        <input
          id={ids.inputId}
          aria-describedby={`${ids.descriptionId} ${ids.errorId}`}
        />
      </FormField>
      <RhfField
        control={form.control}
        name="email"
        label="Email"
        render={({ field, fieldState }) => (
          <input
            {...field}
            id={ids.inputId}
            aria-invalid={fieldState.invalid}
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
