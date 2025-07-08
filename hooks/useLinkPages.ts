import { useEffect, useState } from 'react'

interface LinkPage {
  id: number
  name: string
  slug: string
}

const useLinkPages = (linkPages: LinkPage[]) => {
  const tabletBreakpoint = 768
  const desktopBreakpoint = 1200
  const [mainLinkData, setMainLinkData] = useState<LinkPage[]>(
    linkPages.slice(0, 8)
  )
  const [subLinkData, setSubLinkData] = useState<LinkPage[]>(
    linkPages.slice(0, 4)
  )

  const getScreenSize = () =>
    typeof window !== 'undefined' ? window.innerWidth : 0
  const [screenSize, setScreenSize] = useState<number>(getScreenSize())

  // Function to update link data based on screen size
  const updateLinks = (size: number) => {
    if (size >= desktopBreakpoint) {
      setMainLinkData(linkPages.slice(0, 8))
      setSubLinkData(linkPages.slice(8))
    } else if (size >= tabletBreakpoint) {
      setMainLinkData(linkPages.slice(0, 4))
      setSubLinkData(linkPages.slice(4))
    } else {
      setMainLinkData(linkPages)
      setSubLinkData([])
    }
  }

  useEffect(() => {
    updateLinks(screenSize)
  }, [screenSize, linkPages])

  // Handle window resize
  useEffect(() => {
    const handleResize = () => {
      const newSize = getScreenSize()
      setScreenSize(newSize)
      updateLinks(newSize)
    }

    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [linkPages])

  return { mainLinkData, subLinkData }
}

export default useLinkPages
