import type React from 'react'

import './entry-field.sass'

type EntryFieldProps = {
  children: React.ReactNode
  label: string
  /** What the answer amounts to, at the label's other end: « Défense 42 ». */
  result?: string
}

/** One question of an entry: its name over its answers. The control inside carries the same name for assistive technology. */
export const EntryField: React.FC<EntryFieldProps> = ({
  children,
  label,
  result
}) => (
  <div className='entry-field'>
    <div className='field-head'>
      <span aria-hidden='true' className='field-label'>
        {label}
      </span>
      {result !== undefined && <output>{result}</output>}
    </div>
    {children}
  </div>
)
