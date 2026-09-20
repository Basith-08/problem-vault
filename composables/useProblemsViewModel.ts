import type { Problem, ProblemFilters } from '~/shared/types/domain'

export function useProblemsViewModel() {
  const service = useProblemService()
  const problems = ref<Problem[]>([])
  const isLoading = ref(true)
  const error = ref('')
  const filters = reactive<ProblemFilters>({
    search: '',
    visibility: 'ALL',
    tag: '',
    sort: 'updated_at',
  })
  let requestId = 0

  async function load() {
    const currentRequest = ++requestId
    isLoading.value = true
    error.value = ''
    try {
      const result = await service.list(filters)
      if (currentRequest === requestId) problems.value = result
    } catch (err) {
      error.value = err instanceof Error ? err.message : 'We could not load your problems.'
    } finally {
      if (currentRequest === requestId) isLoading.value = false
    }
  }

  let timer: ReturnType<typeof setTimeout> | undefined
  const debouncedLoad = () => {
    if (timer) clearTimeout(timer)
    timer = setTimeout(load, 240)
  }
  watch(() => [filters.search, filters.visibility, filters.tag, filters.sort], debouncedLoad)
  onMounted(load)
  return reactive({ problems, filters, isLoading, error, load })
}
