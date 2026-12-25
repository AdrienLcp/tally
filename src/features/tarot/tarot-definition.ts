import type { GameDefinition } from '@/features/sheet-frame/game-definition'

import { TarotMark } from './presentation/tarot-mark'

export const tarotDefinition: GameDefinition = {
  entryCount: ({ count, translate }) => translate('cards.deals', { count }),
  hasDealer: true,
  id: 'tarot',
  load: async () => (await import('./tarot-module')).tarotModule,
  Mark: TarotMark,
  name: 'tarot.name',
  sides: {
    count: { max: 5, min: 3, usual: 4 },
    kind: 'players',
    membersMax: 1
  },
  variants: []
}
