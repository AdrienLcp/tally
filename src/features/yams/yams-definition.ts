import type { GameDefinition } from '@/features/sheet-frame/game-definition'

import { YamsMark } from './presentation/yams-mark'

export const yamsDefinition: GameDefinition = {
  entryCount: ({ count, translate }) => translate('yams.cells', { count }),
  id: 'yams',
  load: async () => (await import('./yams-module')).yamsModule,
  Mark: YamsMark,
  name: 'yams.name',
  sides: {
    count: { max: 8, min: 1, usual: 2 },
    kind: 'players',
    membersMax: 1
  },
  variants: []
}
