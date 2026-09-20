import type { Problem, ProblemDraft, ProblemFilters } from '~/shared/types/domain'
import { AppError } from '~/shared/utils/errors'
import { normalizeProblemDraft } from '~/shared/validation/problem'

export function useProblemService() {
  const problems = useProblemRepository()
  const user = useInfrastructureUser()
  const problemCache = useState<Record<string, Problem>>('problem-cache', () => ({}))

  function requireUser() {
    if (!user.value) throw new AppError('AUTHENTICATION_ERROR', 'Please sign in to continue.')
    return user.value.id
  }

  async function list(filters: ProblemFilters) {
    return problems.list(filters, requireUser())
  }
  async function stats() {
    return problems.getStats(requireUser())
  }
  async function get(id: string) {
    const ownerId = requireUser()
    const cacheKey = `${ownerId}:${id}`
    if (problemCache.value[cacheKey]) return problemCache.value[cacheKey]
    const problem = await problems.getById(id, ownerId)
    if (problem) problemCache.value[cacheKey] = problem
    return problem
  }
  async function getPublic(slug: string) {
    return problems.getPublicBySlug(slug)
  }
  async function listPublic(filters: Pick<ProblemFilters, 'search' | 'tag' | 'sort'>) {
    return problems.listPublic(filters)
  }

  async function create(rawDraft: ProblemDraft): Promise<Problem> {
    const ownerId = requireUser()
    const draft = normalizeProblemDraft(rawDraft)
    const created = await problems.create(draft, ownerId)
    problemCache.value[`${ownerId}:${created.id}`] = created
    return created
  }

  async function update(id: string, rawDraft: ProblemDraft): Promise<Problem> {
    const ownerId = requireUser()
    const draft = normalizeProblemDraft(rawDraft)
    const updated = await problems.update(id, draft, ownerId)
    problemCache.value[`${ownerId}:${id}`] = updated
    return updated
  }

  async function remove(id: string) {
    const ownerId = requireUser()
    const result = await problems.remove(id)
    delete problemCache.value[`${ownerId}:${id}`]
    return result
  }
  return { list, listPublic, stats, get, getPublic, create, update, remove }
}
