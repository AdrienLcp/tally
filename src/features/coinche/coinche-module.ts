import { sealGameModule } from '@/features/sheet-frame/game-module'

import { CoincheClosedSheet } from './presentation/coinche-closed-sheet'
import { CoincheSheet } from './presentation/coinche-sheet'
import { coincheDealSchema, coincheRuleset } from './ruleset/coinche-ruleset'

export const coincheModule = sealGameModule({
  ClosedSheet: CoincheClosedSheet,
  entrySchema: coincheDealSchema,
  OpenSheet: CoincheSheet,
  ruleset: coincheRuleset
})
