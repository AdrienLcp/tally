import { type RefObject, useEffect } from 'react'

/**
 * The dock covers the lines it stands on: as it unfolds, what it fills is
 * kept just above it. The sheet carries the dock's height as `--dock-height`,
 * for the scroll margin of whatever may be picked.
 */
export const useKeptAboveDock = ({
  picked,
  pickedSelector,
  sheet
}: {
  /** What is picked, `null` while the dock is closed. */
  picked: unknown
  pickedSelector: string
  sheet: RefObject<HTMLElement | null>
}): void =>
  useEffect(() => {
    const dock = sheet.current?.querySelector('.dock')

    if (picked === null || dock === null || dock === undefined) {
      return
    }

    const observer = new ResizeObserver(() => {
      sheet.current?.style.setProperty(
        '--dock-height',
        `${dock.getBoundingClientRect().height}px`
      )
      sheet.current
        ?.querySelector(pickedSelector)
        ?.scrollIntoView({ block: 'nearest', inline: 'nearest' })
    })
    observer.observe(dock)

    return () => observer.disconnect()
  }, [picked, pickedSelector, sheet])
