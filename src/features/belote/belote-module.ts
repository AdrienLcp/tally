import { sealGameModule } from '@/features/sheet-frame/game-module'

import { BeloteClosedSheet } from './presentation/belote-closed-sheet'
import { BeloteSheet } from './presentation/belote-sheet'
import { beloteDealSchema, beloteRuleset } from './ruleset/belote-ruleset'

export const beloteModule = sealGameModule({
  ClosedSheet: BeloteClosedSheet,
  entrySchema: beloteDealSchema,
  OpenSheet: BeloteSheet,
  ruleset: beloteRuleset
})
