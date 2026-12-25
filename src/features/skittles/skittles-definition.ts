import type { GameDefinition } from '@/features/sheet-frame/game-definition'

import { SkittlesMark } from './presentation/skittles-mark'
import { MISSES_CHOICES, MISSES_OPTION } from './ruleset/skittles-ruleset'

export const skittlesDefinition: GameDefinition = {
  entryCount: ({ count, translate }) => translate('skittles.throws', { count }),
  id: 'skittles',
  load: async () => (await import('./skittles-module')).skittlesModule,
  Mark: SkittlesMark,
  name: 'skittles.name',
  options: [
    {
      choices: [
        { id: MISSES_CHOICES.out, label: 'skittles.misses.out' },
        { id: MISSES_CHOICES.playOn, label: 'skittles.misses.playOn' }
      ],
      id: MISSES_OPTION,
      label: 'skittles.misses.label'
    }
  ],
  sides: {
    count: { max: 12, min: 2, usual: 2 },
    kind: 'players',
    membersMax: 1
  },
  variants: []
}
