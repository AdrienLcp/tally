import type React from 'react'
import { useReducer } from 'react'

import {
  announcedTouchPoints,
  isStandaloneDisplay
} from '@/infrastructure/browser'
import { Main } from '@/presentation/components/main'
import { useTranslate } from '@/presentation/i18n/i18n-provider'

import { EMPTY_TOUCH_TALLY, type Finger, tallyTouch } from './touch-tally'

import './touch-lab-page.sass'

/** Read on the surface itself: the rings and the hint let every pointer through. */
const fingerOf = (event: React.PointerEvent<HTMLDivElement>): Finger => ({
  id: event.pointerId,
  x: event.nativeEvent.offsetX,
  y: event.nativeEvent.offsetY
})

/** A long press would otherwise open the browser's menu over the fingers. */
const keepContextMenuClosed = (event: React.MouseEvent): void => {
  event.preventDefault()
}

/**
 * Step 02's instrument, linked from no screen: what a real phone reports when
 * a table rests its fingers on it. A ring shows and goes with its finger, with
 * no transition, so the screen never claims a touch the browser lost.
 */
export const TouchLabPage: React.FC = () => {
  const translate = useTranslate()
  const [tally, recordTouch] = useReducer(tallyTouch, EMPTY_TOUCH_TALLY)

  return (
    <Main className='touch-lab-page'>
      <title>{translate('touchLab.title')}</title>
      <meta content='noindex' name='robots' />
      <header className='readout'>
        <h1 className='lab-title'>{translate('touchLab.title')}</h1>
        <dl className='figures'>
          <dt>{translate('touchLab.now')}</dt>
          <dd>{tally.fingers.length}</dd>
          <dt>{translate('touchLab.highest')}</dt>
          <dd>{tally.highestCount}</dd>
          <dt>{translate('touchLab.takenAway')}</dt>
          <dd>{tally.takenAwayCount}</dd>
          <dt>{translate('touchLab.announced')}</dt>
          <dd>{announcedTouchPoints()}</dd>
        </dl>
        <p className='opened'>
          {translate(
            isStandaloneDisplay()
              ? 'touchLab.opened.installed'
              : 'touchLab.opened.tab'
          )}
        </p>
      </header>
      <div
        aria-label={translate('touchLab.hint')}
        className='surface'
        onContextMenu={keepContextMenuClosed}
        onPointerCancel={(event) =>
          recordTouch({ fingerId: event.pointerId, type: 'taken-away' })
        }
        onPointerDown={(event) =>
          recordTouch({ finger: fingerOf(event), type: 'down' })
        }
        onPointerLeave={(event) =>
          recordTouch({ fingerId: event.pointerId, type: 'lifted' })
        }
        onPointerMove={(event) =>
          recordTouch({ finger: fingerOf(event), type: 'moved' })
        }
        onPointerUp={(event) =>
          recordTouch({ fingerId: event.pointerId, type: 'lifted' })
        }
        role='application'
      >
        {tally.fingers.length === 0 && (
          <p className='hint'>{translate('touchLab.hint')}</p>
        )}
        {tally.fingers.map((finger) => (
          <span
            className='ring'
            key={finger.id}
            style={{
              '--finger-x': `${finger.x}px`,
              '--finger-y': `${finger.y}px`
            }}
          />
        ))}
      </div>
    </Main>
  )
}
