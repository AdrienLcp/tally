import { composeClassName } from '@adrienlcp/react-aria'
import type React from 'react'
import {
  Button as AriaButton,
  type ButtonProps as AriaButtonProps,
  RadioGroup
} from 'react-aria-components'

import { RadioOption } from './radio-option'

import './key.sass'

/** A round key: one touch writes what it says. */
export const Key: React.FC<AriaButtonProps> = ({ className, ...props }) => (
  <AriaButton {...props} className={composeClassName(className, 'key')} />
)

type KeyChoiceProps<Value extends string> = {
  /** How many keys a line holds. */
  columns: number
  label: string
  onChange: (value: Value) => void
  options: readonly {
    /** What the key shows: its word, or the pips of a die. */
    content: React.ReactNode
    /** What it is called when its content is drawn, not written. */
    label?: string
    value: Value
  }[]
  value: Value | null
}

/** One answer among short ones, a round key each: a bid, a count. */
export const KeyChoice = <Value extends string>({
  columns,
  label,
  onChange,
  options,
  value
}: KeyChoiceProps<Value>) => (
  <RadioGroup
    aria-label={label}
    className='keys'
    onChange={(picked) => {
      const option = options.find((candidate) => candidate.value === picked)
      if (option !== undefined) {
        onChange(option.value)
      }
    }}
    orientation='horizontal'
    style={{ '--key-columns': columns }}
    value={value}
  >
    {options.map((option) => (
      <RadioOption
        aria-label={option.label}
        className='key'
        key={option.value}
        value={option.value}
      >
        {option.content}
      </RadioOption>
    ))}
  </RadioGroup>
)
