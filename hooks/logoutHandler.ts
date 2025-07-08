export default function logoutHandler() {
  localStorage.removeItem('token')
  localStorage.removeItem('refreshToken')

  if (typeof window !== 'undefined') window.location.href = '/'
}
