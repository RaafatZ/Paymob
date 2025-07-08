// hooks/useFilter.ts
import { useCallback, useState } from 'react'
import { usePathname, useRouter, useSearchParams } from 'next/navigation'

interface UseFilterParams {
  paramKey: string
  defaultValue?: string
  resetPage?: boolean
}

const useFilterClickHanlder = ({
  paramKey,
  defaultValue,
  resetPage = true,
}: UseFilterParams) => {
  const router = useRouter()
  const searchParams = useSearchParams()
  const pathName = usePathname()

  const [selectedValue, setSelectedValue] = useState<
    string | number | undefined
  >(searchParams?.get(paramKey) || defaultValue)

  const handleCardClick = useCallback(
    (value?: string | number) => {
      if (value === selectedValue) return

      setSelectedValue(value?.toString())

      const params = new URLSearchParams(searchParams?.toString() || '')

      if (value) {
        params.set(paramKey, value.toString())
      } else {
        params.delete(paramKey)
      }

      if (resetPage) {
        params.set('page', '1')
      }

      const newUrl = `${pathName}?${params.toString()}`
      router.push(newUrl, { scroll: false })
    },
    [paramKey, pathName, resetPage, router, searchParams]
  )

  return { selectedValue, setSelectedValue, handleCardClick }
}

export default useFilterClickHanlder
