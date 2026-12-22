import {
  THEME_PREFERENCES,
  type ThemePreference
} from '@adrienlcp/theme-preference'
import { useThemePreference } from '@adrienlcp/theme-preference/react'
import type React from 'react'
import { flushSync } from 'react-dom'

import { SegmentedChoice } from '@/presentation/components/segmented-choice'
import { useTranslate } from '@/presentation/i18n/i18n-provider'
import { themeStore } from '@/theme'

/**
 * The new scheme opens as a disc from the segment picked (`theme-turns` in
 * `_page-motion.sass`), found by its value: no other choice on a page offers
 * `system`, `light` or `dark`.
 */
const turnThemeFrom = ({
  picked,
  turn
}: {
  picked: ThemePreference
  turn: () => void
}): void => {
  const segment = document
    .querySelector(`.segment input[value="${picked}"]`)
    ?.closest('.segment')
  if (
    segment === null ||
    segment === undefined ||
    !('startViewTransition' in document)
  ) {
    turn()
    return
  }

  const { height, left, top, width } = segment.getBoundingClientRect()
  const root = document.documentElement
  root.style.setProperty('--press-x', `${left + width / 2}px`)
  root.style.setProperty('--press-y', `${top + height / 2}px`)
  root.dataset.themeTurns = ''
  const transition = document.startViewTransition(() => flushSync(turn))
  void transition.finished.finally(() => {
    delete root.dataset.themeTurns
  })
}

/** The device's own scheme, the day's or the night's: three segments, one pressed. */
export const ThemeSwitch: React.FC = () => {
  const translate = useTranslate()
  const { preference, setPreference } = useThemePreference(themeStore)

  return (
    <SegmentedChoice<ThemePreference>
      aria-label={translate('theme.label')}
      onChange={(picked) =>
        turnThemeFrom({ picked, turn: () => setPreference(picked) })
      }
      options={THEME_PREFERENCES.map((candidate) => ({
        label: translate(`theme.${candidate}`),
        value: candidate
      }))}
      value={preference}
    />
  )
}
