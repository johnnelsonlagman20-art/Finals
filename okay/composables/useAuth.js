// composables/useAuth.js
// Frontend-only authentication as required by the assignment:
// no backend/API auth — just checks against predefined credentials.

const VALID_EMAIL = 'admin@gmail.com'
const VALID_PASSWORD = 'admin123'
const STORAGE_KEY = 'weatherly-auth'

export function useAuth() {
  const isAuthenticated = useState('isAuthenticated', () => false)

  function login(email, password) {
    if (email === VALID_EMAIL && password === VALID_PASSWORD) {
      isAuthenticated.value = true
      if (import.meta.client) {
        localStorage.setItem(STORAGE_KEY, 'true')
      }
      return { success: true }
    }
    return { success: false, message: 'Invalid email or password.' }
  }

  function logout() {
    isAuthenticated.value = false
    if (import.meta.client) {
      localStorage.removeItem(STORAGE_KEY)
    }
    navigateTo('/')
  }

  function checkAuth() {
    if (import.meta.client) {
      isAuthenticated.value = localStorage.getItem(STORAGE_KEY) === 'true'
    }
    return isAuthenticated.value
  }

  return { isAuthenticated, login, logout, checkAuth }
}
