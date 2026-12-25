import type { GameDefinition } from '@/features/sheet-frame/game-definition'

import { PetanqueMark } from './presentation/petanque-mark'
import type { PetanqueVariantId } from './ruleset/petanque-ruleset'

const TO_13: PetanqueVariantId = 'to-13'
const TO_11: PetanqueVariantId = 'to-11'

export const petanqueDefinition: GameDefinition = {
  entryCount: ({ count, translate }) => translate('petanque.ends', { count }),
  id: 'petanque',
  load: async () => (await import('./petanque-module')).petanqueModule,
  Mark: PetanqueMark,
  name: 'petanque.name',
  // Up to three names a team: a triplette.
  sides: { count: { max: 2, min: 2, usual: 2 }, kind: 'teams', membersMax: 3 },
  variants: [
    {
      caption: 'petanque.variants.to13.caption',
      id: TO_13,
      label: 'petanque.variants.to13.label'
    },
    {
      caption: 'petanque.variants.to11.caption',
      id: TO_11,
      label: 'petanque.variants.to11.label'
    }
  ]
}
