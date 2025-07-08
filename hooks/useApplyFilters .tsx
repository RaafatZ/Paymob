import { FilterKey } from '@/constant/filterTypes'
import { FiltersFormData } from '@/types/filter'
import {
  useParams,
  usePathname,
  useRouter,
  useSearchParams,
} from 'next/navigation'

const rangeParams: Record<string, string> = {
  priceRange: 'price',
  downPaymentRange: 'down_payment',
  areaRange: 'area_squared',
}

const isEmptyValue = (value: any): boolean => {
  if (typeof value === 'boolean' && value == false) return true

  if (Array.isArray(value)) return value.length === 0

  if (typeof value === 'object' && value !== null) {
    return Object.values(value).every(
      (val) => val === '' || val === null || val === undefined
    )
  }

  return value === '' || value === null || value === undefined
}

const isDataEmpty = (data: FiltersFormData): boolean =>
  Object.values(data).every(isEmptyValue)

export const useApplyFilters = () => {
  const router = useRouter()
  const pathname = usePathname()
  const { lng } = useParams<{ lng: string }>()
  const searchParams = useSearchParams()
  const isHome = pathname === `/${lng}`

  return {
    handleApplyFilters: (data: FiltersFormData, onSuccess?: () => void) => {
      const newParams = new URLSearchParams(searchParams.toString())

      if (isDataEmpty(data)) {
        // Clear all filter params if data is empty
        Object.values(FilterKey).forEach((param) => newParams.delete(param))
        newParams.delete('filters')
      } else {
        Object.entries(data).forEach(([key, value]) => {
          // Skip if value is empty/falsy
          if (isEmptyValue(value)) {
            newParams.delete(key)
            return
          }

          // Handle boolean values
          if (typeof value === 'boolean') {
            value ? newParams.set(key, 'true') : newParams.delete(key)
          }

          // Handle array values
          else if (Array.isArray(value)) {
            const extractedValues = value
              .map((item) =>
                typeof item === 'object' && 'value' in item ? item.value : item
              )
              .filter((v) => !isEmptyValue(v))

            extractedValues.length
              ? newParams.set(key, extractedValues.join(','))
              : newParams.delete(key)
          }

          // Handle range values
          else if (
            typeof value === 'object' &&
            value !== null &&
            rangeParams[key]
          ) {
            const prefix = rangeParams[key]
            if (!isEmptyValue(value.min))
              newParams.set(`${prefix}_gte`, value.min.toString())
            if (!isEmptyValue(value.max))
              newParams.set(`${prefix}_lte`, value.max.toString())
          }

          // Handle other values
          else if (!isEmptyValue(value)) {
            newParams.set(key, value.toString())
          }

          // Only set filters param if there's actual data
          !isDataEmpty(data) &&
            newParams.set('filters', encodeURIComponent(JSON.stringify(data)))
        })
      }

      router.push(
        isHome
          ? `/${lng}/search?${newParams.toString()}`
          : `?${newParams.toString()}`
      )
      onSuccess?.()
    },
  }
}
