import type { Tag } from '~/shared/types/domain'
import { toAppError } from '~/shared/utils/errors'

export function useTagRepository() {
  const client = useInfrastructureSupabase()
  async function list(): Promise<Tag[]> {
    const { data, error } = await client.from('tags').select('*').order('normalized_name')
    if (error) throw toAppError(error, 'We could not load tags.')
    return (data || []) as Tag[]
  }
  return { list }
}
