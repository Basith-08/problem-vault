import type { Problem, ProblemDraft, Visibility } from '~/shared/types/domain'
import { validateProblemDraft, type ProblemValidationErrors } from '~/shared/validation/problem'

const emptyDraft = (): ProblemDraft => ({
  title: '',
  problem: '',
  context: '',
  root_cause: '',
  investigation: '',
  solution: '',
  visibility: 'PRIVATE',
  tags: [],
})

export function useProblemFormViewModel(existing?: Ref<Problem | null | undefined>) {
  const service = useProblemService()
  const draft = reactive<ProblemDraft>(emptyDraft())
  const errors = ref<ProblemValidationErrors>({})
  const isSubmitting = ref(false)
  const submitError = ref('')
  const saved = ref(false)
  const isEdit = computed(() => Boolean(existing?.value))

  watch(
    existing || ref(null),
    (problem) => {
      if (!problem) return
      Object.assign(draft, {
        title: problem.title,
        problem: problem.problem,
        context: problem.context || '',
        root_cause: problem.root_cause || '',
        investigation: problem.investigation || '',
        solution: problem.solution,
        visibility: problem.visibility,
        tags: problem.tags.map((tag) => tag.normalized_name),
      })
    },
    { immediate: true },
  )

  async function submit() {
    errors.value = validateProblemDraft(draft)
    submitError.value = ''
    saved.value = false
    if (Object.keys(errors.value).length) return null
    isSubmitting.value = true
    try {
      const result = isEdit.value ? await service.update(existing!.value!.id, draft) : await service.create(draft)
      saved.value = true
      return result
    } catch (err) {
      submitError.value = err instanceof Error ? err.message : 'We could not save your problem. Please try again.'
      return null
    } finally {
      isSubmitting.value = false
    }
  }
  function setVisibility(value: Visibility) {
    draft.visibility = value
  }
  function addTag(value: string) {
    const next = value.trim().toLowerCase().replace(/\s+/g, '-')
    if (next && !draft.tags.includes(next) && draft.tags.length < 12) draft.tags.push(next)
  }
  function removeTag(value: string) {
    draft.tags = draft.tags.filter((tag) => tag !== value)
  }
  return reactive({
    draft,
    errors,
    isSubmitting,
    submitError,
    saved,
    isEdit,
    submit,
    setVisibility,
    addTag,
    removeTag,
  })
}
