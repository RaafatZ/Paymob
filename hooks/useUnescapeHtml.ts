import { useCallback } from 'react'

const useUnescapeHtml = () => {
  const unescapeHtml = useCallback((str: string): string => {
    const map: { [key: string]: string } = {
      '&#39;': "'",
      '&amp;': '&',
      '&lt;': '<',
      '&gt;': '>',
      '&quot;': '"',
      '&#x2F;': '/',
    }
    return str.replace(/&(amp|lt|gt|quot|#39|#x2F);/g, (m) => map[m])
  }, [])

  return unescapeHtml
}

export default useUnescapeHtml
