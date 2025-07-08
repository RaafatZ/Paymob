import { useState, useMemo } from 'react'
import htmlTruncate from 'html-truncate'

const useTruncatedText = (text: string, maxLength: number = 400) => {
  const [expanded, setExpanded] = useState<boolean>(false)

  const toggleExpand = () => setExpanded((prev) => !prev)

  const truncatedText = useMemo(() => {
    if (text.length <= maxLength) return text

    return !expanded ? htmlTruncate(text, maxLength, { ellipsis: '...' }) : text
  }, [expanded, text, maxLength])

  return { truncatedText, expanded, toggleExpand }
}

export default useTruncatedText
