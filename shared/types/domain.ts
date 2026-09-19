import type { Tables } from '~/infrastructure/supabase/types'

export type Visibility = 'PRIVATE' | 'PUBLIC'
export type Profile = Tables<'profiles'>
export type Tag = Tables<'tags'>
export type ProblemRecord = Tables<'problems'>

export type Problem = ProblemRecord & { tags: Tag[] }
export type ProblemDraft = Pick<
  ProblemRecord,
  'title' | 'problem' | 'context' | 'root_cause' | 'investigation' | 'solution' | 'visibility'
> & { tags: string[] }
export type ProblemFilters = {
  search: string
  visibility: 'ALL' | Visibility
  tag: string
  sort: 'updated_at' | 'created_at' | 'title'
}
export type AppErrorCode =
  | 'VALIDATION_ERROR'
  | 'AUTHENTICATION_ERROR'
  | 'AUTHORIZATION_ERROR'
  | 'NOT_FOUND'
  | 'CONFLICT'
  | 'DATABASE_ERROR'
  | 'NETWORK_ERROR'
  | 'UNKNOWN_ERROR'
