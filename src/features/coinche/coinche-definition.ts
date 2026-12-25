import type { GameDefinition } from '@/features/sheet-frame/game-definition'

import { CoincheMark } from './presentation/coinche-mark'
import {
  ANNOUNCEMENTS_CHOICES,
  ANNOUNCEMENTS_OPTION,
  COUNTING_CHOICES,
  COUNTING_OPTION,
  type CoincheVariantId
} from './ruleset/coinche-ruleset'

const TO_2000: CoincheVariantId = 'to-2000'
const TO_1000: CoincheVariantId = 'to-1000'

export const coincheDefinition: GameDefinition = {
  entryCount: ({ count, translate }) => translate('cards.deals', { count }),
  hasDealer: true,
  id: 'coinche',
  load: async () => (await import('./coinche-module')).coincheModule,
  Mark: CoincheMark,
  name: 'coinche.name',
  options: [
    {
      choices: [
        { id: ANNOUNCEMENTS_CHOICES.with, label: 'coinche.announcements.with' },
        {
          id: ANNOUNCEMENTS_CHOICES.without,
          label: 'coinche.announcements.without'
        }
      ],
      id: ANNOUNCEMENTS_OPTION,
      label: 'coinche.announcements.label'
    },
    {
      choices: [
        {
          id: COUNTING_CHOICES.pointsAndBid,
          label: 'coinche.counting.pointsAndBid'
        },
        { id: COUNTING_CHOICES.points, label: 'coinche.counting.points' }
      ],
      id: COUNTING_OPTION,
      label: 'coinche.counting.label'
    }
  ],
  sides: { count: { max: 2, min: 2, usual: 2 }, kind: 'teams', membersMax: 2 },
  variants: [
    {
      caption: 'cards.variants.to2000.caption',
      id: TO_2000,
      label: 'cards.variants.to2000.label'
    },
    {
      caption: 'cards.variants.to1000.caption',
      id: TO_1000,
      label: 'cards.variants.to1000.label'
    }
  ]
}
