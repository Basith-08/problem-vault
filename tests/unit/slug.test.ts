import { describe, expect, it } from 'vitest'
import { slugify } from '~/shared/utils/slug'
import { cleanTags, normalizeTag } from '~/shared/utils/tags'

describe('domain text utilities', () => {
  it('creates a readable URL slug', () =>
    expect(slugify('PostgreSQL connection timeout in production')).toBe('postgresql-connection-timeout-in-production'))
  it('normalizes and deduplicates tags', () =>
    expect(cleanTags(['PostgreSQL', ' postgresql ', 'Docker Compose'])).toEqual(['postgresql', 'docker-compose']))
  it('normalizes whitespace in a tag', () => expect(normalizeTag('  Root Cause  ')).toBe('root-cause'))
})
