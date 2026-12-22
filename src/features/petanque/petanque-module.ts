import { sealGameModule } from '@/features/sheet-frame/game-module'

import { PetanqueClosedSheet } from './presentation/petanque-closed-sheet'
import { PetanqueSheet } from './presentation/petanque-sheet'
import { petanqueEndSchema, petanqueRuleset } from './ruleset/petanque-ruleset'

export const petanqueModule = sealGameModule({
  ClosedSheet: PetanqueClosedSheet,
  entrySchema: petanqueEndSchema,
  OpenSheet: PetanqueSheet,
  ruleset: petanqueRuleset
})
