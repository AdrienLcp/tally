import type React from 'react'

import { Total } from '@/features/sheet-frame/presentation/total'
import type { SideView } from '@/features/sheet-frame/sides'
import { DieFace } from '@/presentation/components/die'
import { Pawn } from '@/presentation/components/pawn'
import { ToggleButton } from '@/presentation/components/toggle-button'
import { useTranslate } from '@/presentation/i18n/i18n-provider'

import { LOWER_LINES, UPPER_LINES, type YamsLine } from '../ruleset/yams-lines'
import {
  BONUS_THRESHOLD,
  hasBonus,
  UPPER_BONUS,
  upperSumOf,
  type YamsStanding,
  yamsRuleset
} from '../ruleset/yams-ruleset'

import '@/presentation/components/seat.sass'
import './yams-grid.sass'

/** A cell of the grid, by its player's place and its line. */
export type CellPlace = { readonly line: YamsLine; readonly side: number }

type YamsGridProps = {
  /** The player whose turn it is, by their place: their column stands on a panel. */
  active?: number | null
  /** Picks a cell to fill or correct; left out, the grid is only read. */
  onPick?: (place: CellPlace) => void
  picked?: CellPlace | null
  sides: readonly SideView[]
  standing: YamsStanding
}

const CellFigure: React.FC<{ value: number | undefined }> = ({ value }) =>
  value === undefined ? (
    <span className='cell-dot' />
  ) : (
    <span
      className='cell-value'
      data-struck={value === 0 ? '' : undefined}
      key={value}
    >
      {value}
    </span>
  )

/** The thirteen lines, a column a player, the upper sum on its way to the bonus, the totals at the foot. */
export const YamsGrid: React.FC<YamsGridProps> = ({
  active = null,
  onPick,
  picked = null,
  sides,
  standing
}) => {
  const translate = useTranslate()
  const { totals } = yamsRuleset.scoresOf(standing)
  const columns = [...sides.entries()].map(([place, side]) => ({
    cells: standing.columns[place] ?? {},
    isActive: place === active ? '' : undefined,
    place,
    side
  }))

  const rowOf = (line: YamsLine, face?: number): React.ReactNode => {
    const name = translate(`yams.lines.${line}`)

    return (
      <tr key={line}>
        <th scope='row'>
          <span className='line-name'>
            {face !== undefined && <DieFace count={face} label='' />}
            {name}
          </span>
        </th>
        {columns.map(({ cells, isActive, place, side }) => {
          const value = cells[line]

          return (
            <td data-active={isActive} key={place}>
              {onPick === undefined ? (
                <span className='cell'>
                  <CellFigure value={value} />
                </span>
              ) : (
                <ToggleButton
                  aria-label={translate('yams.cell', {
                    line: name,
                    name: side.name,
                    value:
                      value === undefined
                        ? translate('yams.empty')
                        : String(value)
                  })}
                  className='cell'
                  isSelected={picked?.side === place && picked.line === line}
                  onChange={() => onPick({ line, side: place })}
                >
                  <CellFigure value={value} />
                </ToggleButton>
              )}
            </td>
          )
        })}
      </tr>
    )
  }

  return (
    <div className='yams-scroll'>
      <table
        aria-label={translate('yams.grid')}
        className='yams-grid'
        style={{ '--column-count': sides.length }}
      >
        <colgroup>
          <col className='line-column' />
          {columns.map(({ place }) => (
            <col key={place} />
          ))}
        </colgroup>
        <thead>
          <tr>
            <td />
            {columns.map(({ isActive, place, side }) => (
              <th data-active={isActive} key={place} scope='col'>
                <span className='seat'>
                  <Pawn colour={side.colour} letter={side.letter} />
                  <span className='seat-name'>{side.name}</span>
                </span>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {UPPER_LINES.map((line, index) => rowOf(line, index + 1))}
          <tr className='bonus-row'>
            <th scope='row'>{translate('yams.bonus')}</th>
            {columns.map(({ cells, isActive, place }) => (
              <td data-active={isActive} key={place}>
                {hasBonus(cells) ? (
                  <span className='bonus-won'>+{UPPER_BONUS}</span>
                ) : (
                  <>
                    {upperSumOf(cells)}
                    <span className='bonus-goal'>/{BONUS_THRESHOLD}</span>
                  </>
                )}
              </td>
            ))}
          </tr>
          {LOWER_LINES.map((line) => rowOf(line))}
        </tbody>
        <tfoot>
          <tr>
            <th scope='row'>{translate('yams.total')}</th>
            {columns.map(({ isActive, place }) => (
              <td data-active={isActive} key={place}>
                <Total value={totals[place] ?? 0} />
              </td>
            ))}
          </tr>
        </tfoot>
      </table>
    </div>
  )
}
