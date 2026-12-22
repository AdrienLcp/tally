import { composeClassName } from '@adrienlcp/react-aria'
import { Radio, RadioGroup, type RadioGroupProps } from 'react-aria-components'

import './segmented-choice.sass'

type SegmentedChoiceProps<Value extends string> = Omit<
  RadioGroupProps,
  'children' | 'onChange' | 'orientation' | 'value'
> & {
  onChange: (value: Value) => void
  options: readonly { label: string; value: Value }[]
  value: Value
}

/**
 * One answer among a few, side by side in a pill: the theme.
 * Its name is the caller's `aria-label`: the answers say what is chosen.
 */
export const SegmentedChoice = <Value extends string>({
  className,
  onChange,
  options,
  value,
  ...props
}: SegmentedChoiceProps<Value>) => (
  <RadioGroup
    {...props}
    className={composeClassName(className, 'segmented-choice')}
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
      <Radio className='segment' key={option.value} value={option.value}>
        <span className='segment-word'>{option.label}</span>
      </Radio>
    ))}
  </RadioGroup>
)
