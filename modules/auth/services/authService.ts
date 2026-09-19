export function useAuthService() {
  const client = useInfrastructureSupabase()
  async function signInWithPassword(email: string, password: string) {
    return client.auth.signInWithPassword({ email, password })
  }
  async function signUpWithPassword(email: string, password: string) {
    return client.auth.signUp({
      email,
      password,
      options: { emailRedirectTo: `${window.location.origin}/dashboard` },
    })
  }
  async function updatePassword(password: string) {
    return client.auth.updateUser({ password })
  }
  async function signOut() {
    return client.auth.signOut()
  }
  return { signInWithPassword, signUpWithPassword, updatePassword, signOut }
}
