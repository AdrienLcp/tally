import { composeClassName } from '@adrienlcp/react-aria'
import type React from 'react'
import {
  TextField as AriaTextField,
  type TextFieldProps as AriaTextFieldProps,
  Input
} from 'react-aria-components'

import './text-field.sass'

type TextFieldProps = Omit<AriaTextFieldProps, 'aria-label' | 'children'> & {
  /** The field's name, read aloud: what stands beside it says it to the eye. */
  label: string
  placeholder?: string
  /** The `id` of a `<datalist>` of values to offer while typing. */
  suggestionsId?: string
}

/** One line of text in a pill. */
export const TextField: React.FC<TextFieldProps> = ({
  className,
  label,
  placeholder,
  suggestionsId,
  ...props
}) => (
  <AriaTextField
    {...props}
    aria-label={label}
    className={composeClassName(className, 'text-field')}
  >
    <Input className='input' list={suggestionsId} placeholder={placeholder} />
  </AriaTextField>
)
