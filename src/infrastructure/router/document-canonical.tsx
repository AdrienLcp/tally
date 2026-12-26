import type React from 'react'
import { useLocation } from 'react-router'

import { SITE_ORIGIN } from '@/infrastructure/site-origin'

/** The address search engines file the current page under, hoisted by React into the head. */
export const DocumentCanonical: React.FC = () => (
  <link href={`${SITE_ORIGIN}${useLocation().pathname}`} rel='canonical' />
)
