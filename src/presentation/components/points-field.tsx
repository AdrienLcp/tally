import type React from 'react'
import {
  Button,
  Group,
  Input,
  NumberField,
  Slider,
  SliderThumb,
  SliderTrack
} from 'react-aria-components'

import { LessIcon, MoreIcon } from './icons'

import './key.sass'
import './points-field.sass'

type PointsFieldProps = {
  /** The count the contract asks for, as a hole in the scale. */
  goal?: number
  /** Whether a scale under the count reaches any value in one gesture (default: `true`). */
  hasScale?: boolean
  label: string
  max: number
  onChange: (value: number) => void
  step?: number
  value: number
}

/** A count of points: typed, moved by one, or slid along its scale. */
export const PointsField: React.FC<PointsFieldProps> = ({
  goal,
  hasScale = true,
  label,
  max,
  onChange,
  step = 1,
  value
}) => (
  <div className='points-field'>
    <NumberField
      aria-label={label}
      maxValue={max}
      minValue={0}
      // An emptied field reads as NaN.
      onChange={(next) => onChange(Number.isNaN(next) ? 0 : next)}
      step={step}
      value={value}
    >
      <Group className='points-row'>
        <Button className='key' slot='decrement'>
          <LessIcon aria-hidden='true' />
        </Button>
        <Input className='points-value' />
        <Button className='key' slot='increment'>
          <MoreIcon aria-hidden='true' />
        </Button>
      </Group>
    </NumberField>
    {hasScale && (
      <Slider
        aria-label={label}
        maxValue={max}
        onChange={onChange}
        style={{ '--at': value / max, '--goal': (goal ?? 0) / max }}
        value={value}
      >
        <SliderTrack className='scale'>
          <span className='scale-fill' />
          {goal !== undefined && <span className='scale-goal' />}
          <SliderThumb className='scale-thumb' />
        </SliderTrack>
      </Slider>
    )}
  </div>
)
