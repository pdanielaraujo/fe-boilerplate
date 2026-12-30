export type FormFieldIds = {
  inputId: string
  descriptionId: string
  errorId: string
}

export function createFormFieldIds(id: string): FormFieldIds {
  return {
    inputId: id,
    descriptionId: `${id}-description`,
    errorId: `${id}-error`,
  }
}
