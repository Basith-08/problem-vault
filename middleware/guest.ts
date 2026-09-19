export default defineNuxtRouteMiddleware(() => {
  const user = useInfrastructureUser()
  if (user.value) return navigateTo('/dashboard')
})
