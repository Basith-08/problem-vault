import type { Problem, ProblemFilters, ProblemDraft, ProblemRecord, Tag } from '~/shared/types/domain'
import { toAppError } from '~/shared/utils/errors'
import { uniqueSlug } from '~/shared/utils/slug'

type JoinedProblem = ProblemRecord & {
  problem_tags?: Array<{ tag: Tag | null }>
}

function mapProblem(row: JoinedProblem): Problem {
  return {
    ...row,
    tags: (row.problem_tags || []).flatMap((item) => (item.tag ? [item.tag] : [])),
  }
}

export function useProblemRepository() {
  const client = useInfrastructureSupabase()

  async function list(filters: ProblemFilters, ownerId: string): Promise<Problem[]> {
    let query = client.from('problems').select('*, problem_tags(tag:tags(*))')
    query = query.eq('owner_id', ownerId)
    if (filters.visibility !== 'ALL') query = query.eq('visibility', filters.visibility)
    if (filters.search.trim()) {
      const term = filters.search.trim().replace(/[,()]/g, ' ')
      query = query.or(`title.ilike.%${term}%,problem.ilike.%${term}%,solution.ilike.%${term}%`)
    }
    query = query.order(filters.sort, { ascending: filters.sort === 'title' })
    const { data, error } = await query
    if (error) throw toAppError(error, 'We could not load your problems.')
    const result = ((data || []) as unknown as JoinedProblem[]).map(mapProblem)
    return filters.tag
      ? result.filter((problem) => problem.tags.some((tag) => tag.normalized_name === filters.tag))
      : result
  }

  async function getById(id: string, ownerId: string): Promise<Problem | null> {
    const { data, error } = await client
      .from('problems')
      .select('*, problem_tags(tag:tags(*))')
      .eq('id', id)
      .eq('owner_id', ownerId)
      .maybeSingle()
    if (error) throw toAppError(error, 'We could not load this problem.')
    return data ? mapProblem(data as unknown as JoinedProblem) : null
  }

  async function getPublicBySlug(slug: string): Promise<Problem | null> {
    const { data, error } = await client
      .from('problems')
      .select('*, problem_tags(tag:tags(*))')
      .eq('slug', slug)
      .eq('visibility', 'PUBLIC')
      .maybeSingle()
    if (error) throw toAppError(error, 'We could not load this documentation.')
    return data ? mapProblem(data as unknown as JoinedProblem) : null
  }

  async function listPublic(filters: Pick<ProblemFilters, 'search' | 'tag' | 'sort'>): Promise<Problem[]> {
    let query = client.from('problems').select('*, problem_tags(tag:tags(*))').eq('visibility', 'PUBLIC')
    if (filters.search.trim()) {
      const term = filters.search.trim().replace(/[,()]/g, ' ')
      query = query.or(`title.ilike.%${term}%,problem.ilike.%${term}%,solution.ilike.%${term}%`)
    }
    query = query.order(filters.sort, { ascending: filters.sort === 'title' })
    const { data, error } = await query
    if (error) throw toAppError(error, 'We could not load public documentation.')
    const result = ((data || []) as unknown as JoinedProblem[]).map(mapProblem)
    return filters.tag
      ? result.filter((problem) => problem.tags.some((tag) => tag.normalized_name === filters.tag))
      : result
  }

  async function create(draft: ProblemDraft, ownerId: string): Promise<Problem> {
    const { tags: _tags, ...problemFields } = draft
    const { data, error } = await client
      .from('problems')
      .insert({
        ...problemFields,
        owner_id: ownerId,
        slug: uniqueSlug(draft.title),
      })
      .select()
      .single()
    if (error) throw toAppError(error, 'We could not save your problem. Please try again.')
    return { ...(data as ProblemRecord), tags: [] }
  }

  async function update(id: string, draft: ProblemDraft): Promise<ProblemRecord> {
    const { tags: _tags, ...problemFields } = draft
    const { data, error } = await client.from('problems').update(problemFields).eq('id', id).select().single()
    if (error) throw toAppError(error, 'We could not update your problem. Please try again.')
    return data as ProblemRecord
  }

  async function remove(id: string) {
    const { error } = await client.from('problems').delete().eq('id', id)
    if (error) throw toAppError(error, 'We could not delete your problem. Please try again.')
  }

  async function replaceTags(problemId: string, tags: Tag[]) {
    const { error: deleteError } = await client.from('problem_tags').delete().eq('problem_id', problemId)
    if (deleteError) throw toAppError(deleteError, 'We could not update the tags.')
    if (!tags.length) return
    const { error } = await client
      .from('problem_tags')
      .insert(tags.map((tag) => ({ problem_id: problemId, tag_id: tag.id })))
    if (error) throw toAppError(error, 'We could not update the tags.')
  }

  async function getStats(ownerId: string) {
    const { data, error } = await client.from('problems').select('visibility').eq('owner_id', ownerId)
    if (error) throw toAppError(error, 'We could not load your statistics.')
    const rows = data || []
    return {
      total: rows.length,
      public: rows.filter((row: { visibility: string }) => row.visibility === 'PUBLIC').length,
      private: rows.filter((row: { visibility: string }) => row.visibility === 'PRIVATE').length,
    }
  }

  return {
    list,
    listPublic,
    getById,
    getPublicBySlug,
    create,
    update,
    remove,
    replaceTags,
    getStats,
  }
}
