import { Result } from '@adrienlcp/result'

export { prefersReducedMotion, reloadPage } from '@adrienlcp/browser'
export { useScreenAwake } from '@adrienlcp/browser/react'

/** Whether this browser can run the app's service worker at all. */
export const hasServiceWorker = (): boolean => 'serviceWorker' in navigator

/**
 * Whether the screen takes several touches at once, which a draw by fingers
 * needs. The number a phone announces is no ceiling to read
 * (`docs/architecture.md`, _The draw_): only whether it is more than one.
 */
export const takesSeveralFingers = (): boolean => navigator.maxTouchPoints > 1

/** The browser's languages, most preferred first. */
export const preferredLocales = (): readonly string[] => navigator.languages

/**
 * The browser sends Global Privacy Control: the visitor refused measurement
 * once, for every site. Not in TypeScript's DOM types yet.
 */
export const sendsGlobalPrivacyControl = (): boolean =>
  'globalPrivacyControl' in navigator && navigator.globalPrivacyControl === true

/** The browser's own save dialog. No library, no server, no account. */
export const downloadTextFile = ({
  name,
  text,
  type
}: {
  name: string
  text: string
  type: string
}): Result<void, 'unavailable'> => {
  try {
    const url = URL.createObjectURL(new Blob([text], { type }))
    const link = document.createElement('a')
    link.href = url
    link.download = name
    document.body.append(link)
    link.click()
    link.remove()
    URL.revokeObjectURL(url)

    return Result.success()
  } catch {
    return Result.failure('unavailable')
  }
}

export const readFileText = async (
  file: File
): Promise<Result<string, 'unreadable'>> => {
  try {
    return Result.success(await file.text())
  } catch {
    return Result.failure('unreadable')
  }
}
