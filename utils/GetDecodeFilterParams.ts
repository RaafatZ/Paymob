import { useSearchParams } from 'next/navigation'

const GetDecodeFilterParams = () => {
  const params = useSearchParams()
  const currentFiltersString = params.get('filters')

  const getFilters = () => {
    if (currentFiltersString) {
      try {
        const parsedFilters = JSON.parse(
          decodeURIComponent(currentFiltersString)
        )
        return parsedFilters
      } catch (error) {
        console.error('Error parsing filters:', error)
      }
    }

    return {}
  }

  const groupedParamsData = getFilters()

  return { groupedParamsData }
}

export default GetDecodeFilterParams
