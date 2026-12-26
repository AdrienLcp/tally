import type {
  GameDefinition,
  GameVariant
} from '@/features/sheet-frame/game-definition'

import { DartsMark } from './presentation/darts-mark'
import {
  type DartsVariantId,
  FINISH_CHOICES,
  FINISH_OPTION
} from './ruleset/darts-ruleset'

const variants: readonly (GameVariant & { readonly id: DartsVariantId })[] = [
  {
    caption: 'darts.variants.from501.caption',
    id: '501',
    label: 'darts.variants.from501.label'
  },
  {
    caption: 'darts.variants.from301.caption',
    id: '301',
    label: 'darts.variants.from301.label'
  },
  {
    caption: 'darts.variants.from701.caption',
    id: '701',
    label: 'darts.variants.from701.label'
  }
]

export const dartsDefinition: GameDefinition = {
  entryCount: ({ count, translate }) => translate('darts.visits', { count }),
  id: 'darts',
  load: async () => (await import('./darts-module')).dartsModule,
  Mark: DartsMark,
  name: 'darts.name',
  options: [
    {
      choices: [
        { id: FINISH_CHOICES.double, label: 'darts.finish.double' },
        { id: FINISH_CHOICES.any, label: 'darts.finish.any' }
      ],
      id: FINISH_OPTION,
      label: 'darts.finish.label'
    }
  ],
  sides: {
    count: { max: 12, min: 2, usual: 2 },
    kind: 'players',
    membersMax: 1
  },
  variants
}
