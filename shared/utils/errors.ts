import type { AppErrorCode } from '~/shared/types/domain'

export class AppError extends Error {
  constructor(
    public code: AppErrorCode,
    message: string,
    public override cause?: unknown,
  ) {
    super(message)
    this.name = 'AppError'
  }
}

export function toAppError(error: unknown, fallback = 'Something went wrong. Please try again.'): AppError {
  const message = error instanceof Error ? error.message : ''
  if (/JWT|auth|session/i.test(message))
    return new AppError('AUTHENTICATION_ERROR', 'Your session has expired. Please sign in again.', error)
  if (/duplicate|unique/i.test(message)) return new AppError('CONFLICT', 'That entry already exists.', error)
  return new AppError('DATABASE_ERROR', fallback, error)
}
