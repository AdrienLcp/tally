import type { GameDefinition } from '@/features/sheet-frame/game-definition'

import { FreeMark } from './presentation/free-mark'
import { WINS_CHOICES, WINS_OPTION } from './ruleset/free-ruleset'

export const freeDefinition: GameDefinition = {
  entryCount: ({ count, translate }) => translate('free.lines', { count }),
  id: 'free',
  load: async () => (await import('./free-module')).freeModule,
  Mark: FreeMark,
  name: 'free.name',
  options: [
    {
      choices: [
        { id: WINS_CHOICES.highest, label: 'free.wins.highest' },
        { id: WINS_CHOICES.lowest, label: 'free.wins.lowest' }
      ],
      id: WINS_OPTION,
      label: 'free.wins.label'
    }
  ],
  sides: {
    count: { max: 12, min: 2, usual: 2 },
    kind: 'players',
    membersMax: 1
  },
  variants: []
}
