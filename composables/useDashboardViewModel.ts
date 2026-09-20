import type { Problem } from '~/shared/types/domain'

export function useDashboardViewModel() {
  const service = useProblemService()
  const problems = ref<Problem[]>([])
  const stats = ref({ total: 0, public: 0, private: 0 })
  const isLoading = ref(true)
  const error = ref('')
  onMounted(async () => {
    try {
      const [recent, counts] = await Promise.all([
        service.list({
          search: '',
          visibility: 'ALL',
          tag: '',
          sort: 'updated_at',
        }),
        service.stats(),
      ])
      problems.value = recent.slice(0, 5)
      stats.value = counts
    } catch (err) {
      error.value = err instanceof Error ? err.message : 'We could not load your dashboard.'
    } finally {
      isLoading.value = false
    }
  })
  return reactive({ problems, stats, isLoading, error })
}
