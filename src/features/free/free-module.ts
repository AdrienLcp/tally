import { sealGameModule } from '@/features/sheet-frame/game-module'

import { FreeClosedSheet } from './presentation/free-closed-sheet'
import { FreeSheet } from './presentation/free-sheet'
import { freeLineSchema, freeRuleset } from './ruleset/free-ruleset'

export const freeModule = sealGameModule({
  ClosedSheet: FreeClosedSheet,
  entrySchema: freeLineSchema,
  OpenSheet: FreeSheet,
  ruleset: freeRuleset
})
