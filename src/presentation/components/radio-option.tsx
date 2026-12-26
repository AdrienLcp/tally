import type React from 'react'
import {
  RadioButton,
  type RadioButtonProps,
  RadioField,
  type RadioFieldProps
} from 'react-aria-components'

import './radio-option.sass'

type RadioOptionProps = Omit<RadioFieldProps, 'children' | 'className'> &
  Pick<RadioButtonProps, 'children' | 'className'>

/** One answer of a `RadioGroup`, pressed anywhere on it; `className` draws it. */
export const RadioOption: React.FC<RadioOptionProps> = ({
  children,
  className,
  ...props
}) => (
  <RadioField {...props} className='radio-option'>
    <RadioButton className={className}>{children}</RadioButton>
  </RadioField>
)
