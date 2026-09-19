import type { ProblemDraft } from '~/shared/types/domain'
import { cleanTags } from '~/shared/utils/tags'

export type ProblemValidationErrors = Partial<Record<keyof ProblemDraft, string>>

export function validateProblemDraft(draft: ProblemDraft): ProblemValidationErrors {
  const errors: ProblemValidationErrors = {}
  if (!draft.title.trim()) errors.title = 'Problem title is required.'
  if (!draft.problem.trim()) errors.problem = 'Please describe what happened.'
  if (!draft.solution.trim()) errors.solution = 'Please describe the solution.'
  if (!['PRIVATE', 'PUBLIC'].includes(draft.visibility)) errors.visibility = 'Choose a valid visibility.'
  return errors
}

export function normalizeProblemDraft(draft: ProblemDraft): ProblemDraft {
  return {
    ...draft,
    title: draft.title.trim(),
    problem: draft.problem.trim(),
    context: draft.context?.trim() || null,
    root_cause: draft.root_cause?.trim() || null,
    investigation: draft.investigation?.trim() || null,
    solution: draft.solution.trim(),
    tags: cleanTags(draft.tags),
  }
}
