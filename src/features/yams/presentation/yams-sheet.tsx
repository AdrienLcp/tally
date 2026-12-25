import type React from 'react'
import { useEffect, useRef, useState } from 'react'

import type { OpenSheetProps } from '@/features/sheet-frame/game-module'
import { GameWon } from '@/features/sheet-frame/presentation/game-won'
import { verdictOf } from '@/features/sheet-frame/verdict'
import { Fold } from '@/presentation/components/fold'
import { Pawn } from '@/presentation/components/pawn'
import { useTranslate } from '@/presentation/i18n/i18n-provider'
import { useLast } from '@/presentation/use-last'

import {
  nextToPlay,
  type YamsCell,
  type YamsStanding,
  yamsRuleset
} from '../ruleset/yams-ruleset'
import { CellDock } from './cell-dock'
import { type CellPlace, YamsGrid } from './yams-grid'

import './yams-sheet.sass'

/** A yams grid while it is filled: whose turn it is, the grid, the values of the cell picked. */
export const YamsSheet: React.FC<OpenSheetProps<YamsCell, YamsStanding>> = ({
  onClose,
  play,
  sides
}) => {
  const translate = useTranslate()
  const sheet = useRef<HTMLDivElement>(null)
  const [picked, setPicked] = useState<CellPlace | null>(null)

  const verdict = verdictOf({
    ...yamsRuleset.scoresOf(play.standing),
    sides,
    translate
  })
  const next = nextToPlay(play.standing)
  // Kept while the line folds away, once the grid is full.
  const shownPlayer = sides[useLast(next) ?? -1]
  const written = play.entries.find(
    ({ entry }) => entry.side === picked?.side && entry.line === picked.line
  )
  const pickedPlayer = sides[picked?.side ?? -1]

  // The dock covers the lines it stands on: as it unfolds, the cell it fills
  // is kept just above it.
  useEffect(() => {
    const dock = sheet.current?.querySelector('.cell-dock')

    if (picked === null || dock === null || dock === undefined) {
      return
    }

    const observer = new ResizeObserver(() => {
      sheet.current?.style.setProperty(
        '--dock-height',
        `${dock.getBoundingClientRect().height}px`
      )
      sheet.current
        ?.querySelector('.cell[data-selected]')
        ?.scrollIntoView({ block: 'nearest', inline: 'nearest' })
    })
    observer.observe(dock)

    return () => observer.disconnect()
  }, [picked])

  const fill = (value: number): void => {
    if (picked === null) {
      return
    }

    const entry = { ...picked, value }

    if (written === undefined) {
      play.add(entry)
    } else {
      play.correct({ entry, id: written.id })
    }

    setPicked(null)
  }

  return (
    <div className='yams-sheet' ref={sheet}>
      <div>
        <Fold isOpen={verdict === null}>
          {shownPlayer !== undefined && (
            <p aria-live='polite' className='yams-turn'>
              <Pawn colour={shownPlayer.colour} letter={shownPlayer.letter} />
              {translate('frame.turn', { name: shownPlayer.name })}
            </p>
          )}
        </Fold>
        <GameWon
          isOpen={verdict !== null}
          onClose={onClose}
          sides={sides}
          verdict={verdict}
        />
      </div>
      <YamsGrid
        active={next}
        onPick={(place) =>
          setPicked(
            place.line === picked?.line && place.side === picked.side
              ? null
              : place
          )
        }
        picked={picked}
        sides={sides}
        standing={play.standing}
      />
      <CellDock
        cell={
          picked === null || pickedPlayer === undefined
            ? null
            : {
                line: picked.line,
                player: pickedPlayer,
                value: written?.entry.value
              }
        }
        onClear={() => {
          if (written !== undefined) {
            play.takeBack(written.id)
            setPicked(null)
          }
        }}
        onValue={fill}
      />
    </div>
  )
}
