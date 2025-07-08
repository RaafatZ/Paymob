import { useCallback, useMemo } from 'react'
import { useSearchParams } from 'next/navigation'
import { filterOption, Option } from '@/types/filter'
import { Language } from '@/types/language'
import { formatNumberWithCommas } from '@/hooks/formatNumberWithLocale'
import { NOTSHOWNPARAMS } from '@/constant/filterTypes'

const GetTransformedParamFilters = (
  natureData: filterOption[],
  areasData: filterOption[],
  translationFunc: (key: string) => string,
  lng: Language
) => {
  const searchParams = useSearchParams()

  // Create maps for faster lookups
  const natureMap = useMemo(
    () => new Map(natureData.map((nature) => [nature.value, nature.label])),
    [natureData]
  )
  const areasMap = useMemo(
    () => new Map(areasData.map((area) => [area.value, area.label])),
    [areasData]
  )

  // Function to get the label for district_id and nature
  const findLabel = useCallback(
    (type: string, value: string) => {
      if (type === 'district_id') {
        return areasMap.get(value) || ''
      }
      if (type === 'nature') {
        return natureMap.get(value) || ''
      }
      return value
    },
    [areasMap, natureMap]
  )

  // function for boolean filters
  const createBooleanFilter = (
    param: string | null,
    type: string,
    translationKey: string
  ) => {
    if (param) {
      return {
        label: translationFunc(translationKey),
        value: param,
        type,
      }
    }
    return null
  }

  // function for range filters
  const createRangeFilter = (
    gte: string | null,
    lte: string | null,
    type: string,
    translationKey: string,
    formatFn: (num: number) => string
  ) => {
    if (gte && lte) {
      return {
        value: `${gte},${lte}`,
        label: `${translationFunc(translationKey)}: ${formatFn(Number(gte))} - ${formatFn(Number(lte))}`,
        type: type,
      }
    }
    return null
  }

  // Transform search params into filter options
  const transformedFilters = useMemo(() => {
    const params = new URLSearchParams(searchParams)
    const filters: Option[] = []

    // Boolean filters
    const booleanFilters = [
      createBooleanFilter(
        params.get('hide_sold_out'),
        'hide_sold_out',
        'SOLD_OUT_IS_DONE'
      ),
      createBooleanFilter(
        params.get('ready_to_move'),
        'ready_to_move',
        'READY_TO_MOVE_DONE'
      ),
    ].filter(Boolean) as Option[]

    filters.push(...booleanFilters)

    // Range filters
    const rangeFilters = [
      createRangeFilter(
        params.get('price_gte'),
        params.get('price_lte'),
        'price_range',
        'PRICE_RANGE',
        (num) => formatNumberWithCommas(num, lng)
      ),
      createRangeFilter(
        params.get('down_payment_gte'),
        params.get('down_payment_lte'),
        'down_payment_range',
        'DOWN_PAYMENT_RANGE',
        (num) => formatNumberWithCommas(num, lng)
      ),
      createRangeFilter(
        params.get('area_squared_gte'),
        params.get('area_squared_lte'),
        'area_range',
        'AREA_SPACE',
        (num) => formatNumberWithCommas(num, lng)
      ),
    ].filter(Boolean) as Option[]

    filters.push(...rangeFilters)

    // skip this filters
    params.forEach((value, key) => {
      if (Object.values(NOTSHOWNPARAMS).includes(key as any)) {
        return
      }

      const valuesArray = value.split(',').filter((val) => val.trim())
      valuesArray.forEach((val) => {
        let label = findLabel(key, val.trim())

        if (key === 'no_of_baths') {
          label = `Baths ${val.trim()}`
        } else if (key === 'no_of_bedrooms') {
          label = `Beds ${val.trim()}`
        }

        if (val.trim()) {
          filters.push({
            value: val.trim(),
            label: label,
            type: key,
          })
        }
      })
    })

    return filters
  }, [searchParams, findLabel, createBooleanFilter, createRangeFilter])

  // Filter out only district-related filters
  const districtFilters = useMemo(() => {
    return transformedFilters.filter((filter) => filter.type === 'district_id')
  }, [transformedFilters])

  return {
    transformedFilters, // All filters
    districtFilters, // Only district filters
  }
}

export default GetTransformedParamFilters
