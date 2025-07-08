'use client'

import { UserProfile } from '@/services/UserProfile'
import { useRouter } from 'next/navigation'
import { useEffect } from 'react'
import useAuth from './useAuth'
import { Language } from '@/types/language'

const SyncSavedSearch = ({ lng }: { lng: Language }) => {
  const isLoggedInUser = useAuth()
  const router = useRouter()

  useEffect(() => {
    const savedSearch = async () => {
      const savedData = localStorage.getItem('savedSearch')

      const data = savedData ? JSON.parse(savedData) : []
      const refinedData = data?.map((item: any) => ({
        name: item?.name,
        url: item?.url,
      }))

      await UserProfile.SavedSearch(lng, refinedData).then(() => {
        localStorage.removeItem('savedSearch')
      })
    }

    if (isLoggedInUser) {
      savedSearch()

      if (window.location.pathname === `/${lng}/SavedSearch`) {
        router.push(`/${lng}/UserProfile/SavedSearch`)
      }
    }
  }, [isLoggedInUser, router])

  return null
}

export default SyncSavedSearch
