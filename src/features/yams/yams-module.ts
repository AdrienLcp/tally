import { sealGameModule } from '@/features/sheet-frame/game-module'

import { YamsClosedSheet } from './presentation/yams-closed-sheet'
import { YamsSheet } from './presentation/yams-sheet'
import { yamsCellSchema, yamsRuleset } from './ruleset/yams-ruleset'

export const yamsModule = sealGameModule({
  ClosedSheet: YamsClosedSheet,
  entrySchema: yamsCellSchema,
  OpenSheet: YamsSheet,
  ruleset: yamsRuleset
})
