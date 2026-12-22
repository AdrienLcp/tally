import { composeClassName } from '@adrienlcp/react-aria'
import type React from 'react'
import {
  Button as AriaButton,
  type ButtonProps as AriaButtonProps,
  Link as AriaLink,
  type LinkProps as AriaLinkProps,
  ToggleButton as AriaToggleButton,
  type ToggleButtonProps as AriaToggleButtonProps,
  Tooltip,
  TooltipTrigger
} from 'react-aria-components'

import './icon-button.sass'

type IconPress = {
  /** The icon, alone. */
  children: React.ReactNode
  /** What the control does: read aloud, and shown as its tooltip. */
  label: string
  /** `'soft'` for an action repeated on every row. */
  tone?: 'ink' | 'soft'
}

/** A pointer resting on an icon asks what it does: no need to make it wait long. */
const TOOLTIP_DELAY_MS = 500

const Labelled: React.FC<{ children: React.ReactNode; label: string }> = ({
  children,
  label
}) => (
  <TooltipTrigger delay={TOOLTIP_DELAY_MS}>
    {children}
    <Tooltip className='icon-tooltip' offset={6}>
      {label}
    </Tooltip>
  </TooltipTrigger>
)

/** A repeated or secondary action as an icon alone, named by its label. */
export const IconButton: React.FC<
  Omit<AriaButtonProps, 'aria-label' | 'children'> & IconPress
> = ({ className, label, tone = 'ink', ...props }) => (
  <Labelled label={label}>
    <AriaButton
      {...props}
      aria-label={label}
      className={composeClassName(className, 'icon-button', tone)}
    />
  </Labelled>
)

/** An icon that stays pressed while what it opened is open: the end being corrected. */
export const IconToggleButton: React.FC<
  Omit<AriaToggleButtonProps, 'aria-label' | 'children'> & IconPress
> = ({ className, label, tone = 'ink', ...props }) => (
  <Labelled label={label}>
    <AriaToggleButton
      {...props}
      aria-label={label}
      className={composeClassName(className, 'icon-button', tone)}
    />
  </Labelled>
)

/** The same disc, leading somewhere: the way back. */
export const IconLink: React.FC<
  Omit<AriaLinkProps, 'aria-label' | 'children'> & IconPress
> = ({ className, label, tone = 'ink', ...props }) => (
  <Labelled label={label}>
    <AriaLink
      {...props}
      aria-label={label}
      className={composeClassName(className, 'icon-button', tone)}
    />
  </Labelled>
)
