import { sealGameModule } from '@/features/sheet-frame/game-module'

import { DartsClosedSheet } from './presentation/darts-closed-sheet'
import { DartsSheet } from './presentation/darts-sheet'
import { dartsRuleset, dartsVisitSchema } from './ruleset/darts-ruleset'

export const dartsModule = sealGameModule({
  ClosedSheet: DartsClosedSheet,
  entrySchema: dartsVisitSchema,
  OpenSheet: DartsSheet,
  ruleset: dartsRuleset
})
