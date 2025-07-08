import { useMemo } from 'react'

export const GetLinkPages = (t: (value: string) => string, lng: string) => {
  return useMemo(
    () => [
      { id: 1, name: t('HOME'), slug: `/${lng}/` },
      { id: 2, name: t('REAL_STATE_DEVELOPERS'), slug: `/${lng}/developers` },
      { id: 3, name: t('REAL_STATE_PROJECTS'), slug: `/${lng}/projects` },
      { id: 4, name: t('REAL_STATE_UNITS'), slug: `/${lng}/units` },
      { id: 5, name: t('ABOUT_RED'), slug: `/${lng}/about-us` },
      { id: 6, name: t('RED_EXPO'), slug: `/${lng}/RedExpo` },
      { id: 7, name: t('RED_COLLABORATION'), slug: `/${lng}/collaboration` },
      { id: 8, name: t('CONTACTUS'), slug: `/${lng}/contact-us` },
      { id: 9, name: t('KNOWLEDGE_HUB'), slug: `/${lng}/knowledge-hub` },
      { id: 10, name: t('BLOG'), slug: `/${lng}/Blog` },
      { id: 11, name: t('HELP_CENTER'), slug: `/${lng}/help-center` },
      // { id: 6, name: t('SEARCH'), slug: `/search` },
      // { id: 7, name: t('CAREERS'), slug: `/careers` },
      // { id: 11, name: t('RED_FOUNDERS'), slug: `/partners` },
      // { id: 12, name: t('EVENTS_NEWS'), slug: `/events` },
      // { id: 14, name: t('SPECIAL_OFFER'), slug: `/special-offer` },
    ],
    [t, lng]
  )
}
