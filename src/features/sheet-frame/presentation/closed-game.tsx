import type React from 'react'

import { useTranslate } from '@/presentation/i18n/i18n-provider'

import type { Verdict } from '../verdict'

import './closed-game.sass'

type ClosedGameProps = {
  /** The frame's own actions. */
  actions: React.ReactNode
  /** The score: who has what. */
  board: React.ReactNode
  /** How long the game was: « 13 mènes ». */
  length: string
  /** The entries to read back, under the actions. */
  log?: React.ReactNode
  verdict: Verdict | null
}

/** A sheet once the table ended the game: who won, the score, the entries to read back. */
export const ClosedGame: React.FC<ClosedGameProps> = ({
  actions,
  board,
  length,
  log,
  verdict
}) => {
  const translate = useTranslate()

  return (
    <>
      <div className='verdict'>
        <h2 className='verdict-sentence'>
          {verdict?.sentence ?? translate('frame.verdict.stopped')}
        </h2>
        <p className='verdict-length'>{length}</p>
      </div>
      {board}
      {actions}
      {log}
    </>
  )
}

/** The sides a verdict leaves behind: none while nobody won. */
export const losersOf = ({
  sideCount,
  verdict
}: {
  sideCount: number
  verdict: Verdict | null
}): number[] =>
  verdict === null
    ? []
    : Array.from({ length: sideCount }, (_, place) => place).filter(
        (place) => !verdict.winners.includes(place)
      )
