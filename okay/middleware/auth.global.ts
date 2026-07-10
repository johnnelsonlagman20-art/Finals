// middleware/auth.global.ts
// Runs on every route change. Login (frontend-only) gates access to the rest
// of the app, per assignment requirements.
export default defineNuxtRouteMiddleware((to) => {
  // localStorage only exists client-side; skip on SSR pass
  if (import.meta.server) return

  const isLoggedIn = localStorage.getItem('weatherly-auth') === 'true'
  const isLoginPage = to.path === '/'

  if (!isLoggedIn && !isLoginPage) {
    return navigateTo('/')
  }
  if (isLoggedIn && isLoginPage) {
    return navigateTo('/dashboard')
  }
})
