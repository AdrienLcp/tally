import { sealGameModule } from '@/features/sheet-frame/game-module'

import { TarotClosedSheet } from './presentation/tarot-closed-sheet'
import { TarotSheet } from './presentation/tarot-sheet'
import { tarotDealSchema, tarotRuleset } from './ruleset/tarot-ruleset'

export const tarotModule = sealGameModule({
  ClosedSheet: TarotClosedSheet,
  entrySchema: tarotDealSchema,
  OpenSheet: TarotSheet,
  ruleset: tarotRuleset
})
