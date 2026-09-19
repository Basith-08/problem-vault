import type { Profile } from '~/shared/types/domain'
import { toAppError } from '~/shared/utils/errors'

export function useProfileRepository() {
  const client = useInfrastructureSupabase()
  async function getCurrent(id: string): Promise<Profile | null> {
    const { data, error } = await client.from('profiles').select('*').eq('id', id).maybeSingle()
    if (error) throw toAppError(error, 'We could not load your profile.')
    return data as Profile | null
  }
  async function update(id: string, values: Pick<Profile, 'display_name' | 'avatar_url'>) {
    const { data, error } = await client.from('profiles').update(values).eq('id', id).select().single()
    if (error) throw toAppError(error, 'We could not update your profile.')
    return data as Profile
  }
  return { getCurrent, update }
}
