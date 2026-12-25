import type { GameDefinition } from '@/features/sheet-frame/game-definition'

import { BeloteMark } from './presentation/belote-mark'
import {
  type BeloteVariantId,
  ROUNDING_CHOICES,
  ROUNDING_OPTION,
  TIE_CHOICES,
  TIE_OPTION
} from './ruleset/belote-ruleset'

const TO_1000: BeloteVariantId = 'to-1000'
const TO_501: BeloteVariantId = 'to-501'

export const beloteDefinition: GameDefinition = {
  entryCount: ({ count, translate }) => translate('cards.deals', { count }),
  hasDealer: true,
  id: 'belote',
  load: async () => (await import('./belote-module')).beloteModule,
  Mark: BeloteMark,
  name: 'belote.name',
  options: [
    {
      choices: [
        { id: TIE_CHOICES.heldOver, label: 'belote.tie.heldOver' },
        { id: TIE_CHOICES.fails, label: 'belote.tie.fails' }
      ],
      id: TIE_OPTION,
      label: 'belote.tie.label'
    },
    {
      choices: [
        { id: ROUNDING_CHOICES.exact, label: 'belote.rounding.exact' },
        { id: ROUNDING_CHOICES.toTen, label: 'belote.rounding.toTen' }
      ],
      id: ROUNDING_OPTION,
      label: 'belote.rounding.label'
    }
  ],
  sides: { count: { max: 2, min: 2, usual: 2 }, kind: 'teams', membersMax: 2 },
  variants: [
    {
      caption: 'cards.variants.to1000.caption',
      id: TO_1000,
      label: 'cards.variants.to1000.label'
    },
    {
      caption: 'cards.variants.to501.caption',
      id: TO_501,
      label: 'cards.variants.to501.label'
    }
  ]
}
