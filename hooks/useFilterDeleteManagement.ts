'use client'

import { useRouter, useSearchParams } from 'next/navigation'
import { FiltersObject } from '@/types/filter'

export const useFilterDeleteManagement = () => {
  const router = useRouter()
  const searchParams = useSearchParams()

  const handleDeleteFilter = (
    filterValue: string,
    filterType: string,
    currentFilters: FiltersObject
  ) => {
    const params = new URLSearchParams(searchParams)
    const updatedFilters = { ...currentFilters }

    // Define filter deletion types
    const deletionType: Record<string, () => void> = {
      price_range: () => {
        params.delete('price_lte')
        params.delete('price_gte')
        delete updatedFilters.priceRange
      },
      area_range: () => {
        params.delete('area_squared_lte')
        params.delete('area_squared_gte')
        delete updatedFilters.areaRange
      },
      down_payment_range: () => {
        params.delete('down_payment_lte')
        params.delete('down_payment_gte')
        delete updatedFilters.downPaymentRange
      },
      default: () => {
        const existingValues = params.get(filterType)?.split(',') || []
        const updatedValues = existingValues.filter(
          (val) => val !== filterValue
        )

        if (updatedValues.length > 0) {
          params.set(filterType, updatedValues.join(','))
          if (updatedFilters[filterType]) {
            updatedFilters[filterType] = updatedFilters[filterType].filter(
              (val) => val?.value !== filterValue
            )
          }
        } else {
          params.delete(filterType)
          delete updatedFilters[filterType]
        }
      },
    }

    // Execute the deletion
    const deletionHandler = deletionType[filterType] || deletionType.default
    deletionHandler()

    // Update URL based on remaining filters
    const hasRemainingFilters = Object.keys(updatedFilters).length > 0
    if (hasRemainingFilters) {
      params.set('filters', encodeURIComponent(JSON.stringify(updatedFilters)))
      router.push(`${window.location.pathname}?${params.toString()}`)
    } else {
      router.replace(window.location.pathname)
    }

    return updatedFilters
  }

  const clearAllFilters = () => {
    router.replace(window.location.pathname)
  }

  return {
    handleDeleteFilter,
    clearAllFilters,
  }
}
