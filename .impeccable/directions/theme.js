// Shared by every direction's example pages. The theme chosen on a hub wins
// over the system's; a page styles `:root[data-theme='light' | 'dark']` and
// leaves the system's scheme alone when the attribute is absent.
const THEME_KEY = 'tally-directions.theme'

const readTheme = () => {
  try {
    return localStorage.getItem(THEME_KEY)
  } catch {
    return null
  }
}

const applyTheme = (theme) => {
  if (theme === 'light' || theme === 'dark') {
    document.documentElement.dataset.theme = theme
  } else {
    delete document.documentElement.dataset.theme
  }
}

applyTheme(readTheme())

addEventListener('DOMContentLoaded', () => {
  const buttons = document.querySelectorAll('[data-theme-set]')

  const markCurrent = () => {
    const current = readTheme() ?? 'system'

    for (const button of buttons) {
      button.setAttribute(
        'aria-pressed',
        String(button.dataset.themeSet === current)
      )
    }
  }

  for (const button of buttons) {
    button.addEventListener('click', () => {
      const theme = button.dataset.themeSet

      try {
        if (theme === 'system') {
          localStorage.removeItem(THEME_KEY)
        } else {
          localStorage.setItem(THEME_KEY, theme)
        }
      } catch {
        // A browser that refuses storage still switches this page.
      }

      applyTheme(theme)
      markCurrent()
    })
  }

  markCurrent()
})
