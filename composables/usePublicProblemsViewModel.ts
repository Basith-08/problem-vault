import type { Problem, ProblemFilters } from '~/shared/types/domain'

export function usePublicProblemsViewModel() {
  const service = useProblemService()
  const problems = ref<Problem[]>([])
  const filters = reactive<Pick<ProblemFilters, 'search' | 'tag' | 'sort'>>({ search: '', tag: '', sort: 'updated_at' })
  const isLoading = ref(true)
  const error = ref('')
  let timer: ReturnType<typeof setTimeout> | undefined

  async function load() {
    isLoading.value = true
    error.value = ''
    try {
      problems.value = await service.listPublic(filters)
    } catch (err) {
      error.value = err instanceof Error ? err.message : 'We could not load public documentation.'
    } finally {
      isLoading.value = false
    }
  }

  function scheduleLoad() {
    if (timer) clearTimeout(timer)
    timer = setTimeout(load, 240)
  }

  watch(() => [filters.search, filters.tag, filters.sort], scheduleLoad)
  onMounted(load)
  return reactive({ problems, filters, isLoading, error, load })
}
