import { useSearchParams, usePathname, useRouter } from 'next/navigation'
import { useCallback } from 'react'

/**
 * A custom hook that provides a way to update search parameters in the URL because Next.js useSearchParams hook is Readonly and does not support search params mutation.
 */
function useMutableSearchParams() {
  const router = useRouter()
  const pathname = usePathname()
  const params = useSearchParams()

  const searchParams = new URLSearchParams(params.toString())

  const updateSearchParams = useCallback(() => {
    router.push(pathname + '?' + searchParams.toString())
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname, searchParams])

  return { searchParams, updateSearchParams }
}

export default useMutableSearchParams
