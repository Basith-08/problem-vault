import type { Profile } from '~/shared/types/domain'

export function useProfileViewModel() {
  const repository = useProfileRepository()
  const user = useInfrastructureUser()
  const profile = ref<Profile | null>(null)
  const displayName = ref('')
  const isLoading = ref(true)
  const isSaving = ref(false)
  const message = ref('')
  const error = ref('')
  onMounted(async () => {
    if (!user.value) return
    try {
      profile.value = await repository.getCurrent(user.value.id)
      displayName.value = profile.value?.display_name || ''
    } catch (err) {
      error.value = err instanceof Error ? err.message : 'We could not load your profile.'
    } finally {
      isLoading.value = false
    }
  })
  async function save() {
    if (!user.value) return
    isSaving.value = true
    message.value = ''
    error.value = ''
    try {
      profile.value = await repository.update(user.value.id, {
        display_name: displayName.value.trim() || null,
        avatar_url: profile.value?.avatar_url || null,
      })
      message.value = 'Profile saved.'
    } catch (err) {
      error.value = err instanceof Error ? err.message : 'We could not update your profile.'
    } finally {
      isSaving.value = false
    }
  }
  return reactive({ user, profile, displayName, isLoading, isSaving, message, error, save })
}
