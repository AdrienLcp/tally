import { sealGameModule } from '@/features/sheet-frame/game-module'

import { SkittlesClosedSheet } from './presentation/skittles-closed-sheet'
import { SkittlesSheet } from './presentation/skittles-sheet'
import {
  skittlesRuleset,
  skittlesThrowSchema
} from './ruleset/skittles-ruleset'

export const skittlesModule = sealGameModule({
  ClosedSheet: SkittlesClosedSheet,
  entrySchema: skittlesThrowSchema,
  OpenSheet: SkittlesSheet,
  ruleset: skittlesRuleset
})
