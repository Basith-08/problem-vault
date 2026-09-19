import type { Tag } from '~/shared/types/domain'
import { toAppError } from '~/shared/utils/errors'
import { normalizeTag } from '~/shared/utils/tags'

export function useTagRepository() {
  const client = useInfrastructureSupabase()
  async function list(): Promise<Tag[]> {
    const { data, error } = await client.from('tags').select('*').order('normalized_name')
    if (error) throw toAppError(error, 'We could not load tags.')
    return (data || []) as Tag[]
  }
  async function getOrCreate(names: string[]): Promise<Tag[]> {
    const result: Tag[] = []
    for (const name of names) {
      const normalized = normalizeTag(name)
      if (!normalized) continue
      const { data, error } = await client
        .from('tags')
        .upsert({ name: normalized, normalized_name: normalized }, { onConflict: 'normalized_name' })
        .select()
        .single()
      if (error) throw toAppError(error, 'We could not save tags.')
      result.push(data as Tag)
    }
    return result
  }
  return { list, getOrCreate }
}
