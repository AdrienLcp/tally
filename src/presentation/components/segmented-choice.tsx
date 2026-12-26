import { composeClassName } from '@adrienlcp/react-aria'
import { RadioGroup, type RadioGroupProps } from 'react-aria-components'

import { RadioOption } from './radio-option'

import './segmented-choice.sass'

type SegmentedChoiceProps<Value extends string> = Omit<
  RadioGroupProps,
  'children' | 'onChange' | 'orientation' | 'value'
> & {
  /**
   * How the answers are laid (default: `'row'`):
   * - `'row'` — side by side in one pill
   * - `'grid'` — two a line, each its own pill, for answers too long for a row
   */
  layout?: 'grid' | 'row'
  onChange: (value: Value) => void
  options: readonly { label: string; value: Value }[]
  /** `null` before anything is picked. */
  value: Value | null
}

/**
 * One answer among a few: the theme, what a draw gives.
 * Its name is the caller's `aria-label`: the answers say what is chosen.
 */
export const SegmentedChoice = <Value extends string>({
  className,
  layout = 'row',
  onChange,
  options,
  value,
  ...props
}: SegmentedChoiceProps<Value>) => (
  <RadioGroup
    {...props}
    className={composeClassName(className, 'segmented-choice', layout)}
    onChange={(picked) => {
      const option = options.find((candidate) => candidate.value === picked)
      if (option !== undefined) {
        onChange(option.value)
      }
    }}
    orientation='horizontal'
    value={value}
  >
    {options.map((option) => (
      <RadioOption className='segment' key={option.value} value={option.value}>
        <span className='segment-word'>{option.label}</span>
      </RadioOption>
    ))}
  </RadioGroup>
)
