import { useEffect, useState } from 'react'

const useAuth = () => {
  const [isLoggedin, setIsLoggedin] = useState(false)

  useEffect(() => {
    const handleStorageChange = () => {
      const token = localStorage.getItem('token')
      setIsLoggedin(!!token)
    }

    handleStorageChange()
    window.addEventListener('storage', handleStorageChange)
    return () => {
      window.removeEventListener('storage', handleStorageChange)
    }
  }, [])

  return isLoggedin
}

export default useAuth
