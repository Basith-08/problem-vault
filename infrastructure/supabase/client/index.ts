import type { Database } from '~/infrastructure/supabase/types'

export function useInfrastructureSupabase() {
  return useSupabaseClient<Database>()
}

export function useInfrastructureUser() {
  return useSupabaseUser()
}
