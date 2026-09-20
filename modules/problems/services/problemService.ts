import type { Problem, ProblemDraft, ProblemFilters } from '~/shared/types/domain'
import { AppError } from '~/shared/utils/errors'
import { normalizeProblemDraft } from '~/shared/validation/problem'

export function useProblemService() {
  const problems = useProblemRepository()
  const user = useInfrastructureUser()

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
    return problems.getById(id, requireUser())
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
    return problems.create(draft, ownerId)
  }

  async function update(id: string, rawDraft: ProblemDraft): Promise<Problem> {
    const ownerId = requireUser()
    const draft = normalizeProblemDraft(rawDraft)
    return problems.update(id, draft, ownerId)
  }

  async function remove(id: string) {
    requireUser()
    return problems.remove(id)
  }
  return { list, listPublic, stats, get, getPublic, create, update, remove }
}
