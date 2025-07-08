import { useEffect } from 'react'

const usePreventScroll = (isOpen: boolean) => {
  useEffect(() => {
    const root = document.getElementById('root')
    if (isOpen) {
      document.body.classList.add('no-scroll')
      root?.classList.add('no-scroll')
    } else {
      document.body.classList.remove('no-scroll')
      root?.classList.remove('no-scroll')
    }

    return () => {
      document.body.classList.remove('no-scroll')
      root?.classList.remove('no-scroll')
    }
  }, [isOpen])
}

export default usePreventScroll
