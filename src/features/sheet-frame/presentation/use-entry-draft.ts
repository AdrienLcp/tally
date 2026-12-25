import { useRef, useState } from 'react'

import { prefersReducedMotion } from '@/infrastructure/browser'

import type { Play } from '../game-module'
import type { LogEditing } from './entry-log'

/**
 * The entry a sheet is filling: a new one at the end of the log, or an old one
 * taken back into the form to be corrected.
 */
export const useEntryDraft = <Entry, Standing, Draft extends object>({
  blank,
  draftOf,
  play
}: {
  /** The form before anything is picked. */
  blank: Draft
  /** The form as it was when `entry` was written. */
  draftOf: (entry: Entry) => Draft
  play: Play<Entry, Standing>
}) => {
  const formRef = useRef<HTMLDivElement>(null)
  const [draft, setDraft] = useState(blank)
  const [correctingId, setCorrectingId] = useState<number | null>(null)

  const index = play.entries.findIndex(({ id }) => id === correctingId)
  const corrected = play.entries[index]

  const stopCorrecting = (): void => {
    setCorrectingId(null)
    setDraft(blank)
  }

  const showForm = (): void =>
    formRef.current?.scrollIntoView({
      behavior: prefersReducedMotion() ? 'auto' : 'smooth',
      block:
        formRef.current.offsetHeight > window.innerHeight ? 'start' : 'center'
    })

  const editing: LogEditing = {
    correctingId: corrected?.id ?? null,
    onTakeBack: (id) => {
      play.takeBack(id)
      stopCorrecting()
    },
    onToggleCorrecting: (id) => {
      const logged = play.entries.find((candidate) => candidate.id === id)

      if (logged === undefined || id === correctingId) {
        stopCorrecting()
        return
      }

      setCorrectingId(id)
      setDraft(draftOf(logged.entry))
      showForm()
    }
  }

  return {
    /** Whether the rules take `entry` where the form writes. */
    accepts: (entry: Entry) =>
      play.accepts({ entry, replacing: corrected?.id }),
    /** The standing the entry is written on. */
    before:
      play.standings[
        (corrected === undefined ? play.entries.length : index) - 1
      ],
    draft,
    editing,
    formRef,
    isCorrecting: corrected !== undefined,
    /** The place of the entry being written, from one. */
    number: corrected === undefined ? play.entries.length + 1 : index + 1,
    setDraft,
    write: (entry: Entry): void => {
      if (corrected === undefined) {
        play.add(entry)
      } else {
        play.correct({ entry, id: corrected.id })
      }

      stopCorrecting()

      // A form taller than the screen was written from its foot: back to the totals.
      if ((formRef.current?.offsetHeight ?? 0) > window.innerHeight) {
        window.scrollTo({
          behavior: prefersReducedMotion() ? 'auto' : 'smooth',
          top: 0
        })
      }
    }
  }
}
