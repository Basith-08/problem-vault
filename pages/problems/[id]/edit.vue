<script setup lang="ts">
import type { Problem } from '~/shared/types/domain'
definePageMeta({ layout: 'app', middleware: 'auth' })
const route = useRoute()
const service = useProblemService()
const user = useInfrastructureUser()
const problem = ref<Problem | null>(null)
const isLoading = ref(true)
const loadError = ref('')
let hasLoaded = false
let stopUserWatch: (() => void) | undefined

async function loadProblem() {
  if (!user.value || hasLoaded) return
  hasLoaded = true
  try {
    problem.value = await service.get(String(route.params.id))
    if (!problem.value) loadError.value = 'This problem could not be found.'
  } catch (err) {
    loadError.value = err instanceof Error ? err.message : 'We could not load this problem.'
  } finally {
    isLoading.value = false
  }
}

onMounted(() => {
  stopUserWatch = watch(user, () => void loadProblem(), { immediate: true })
})
onBeforeUnmount(() => stopUserWatch?.())
async function onSubmit(updated: Problem) {
  await navigateTo(`/problems/${updated.id}`)
}
</script>

<template>
  <div class="form-layout">
    <NuxtLink class="back-link" :to="`/problems/${route.params.id}`">← Back to Problem</NuxtLink>
    <div v-if="isLoading" class="empty-state">Loading problem…</div>
    <div v-else-if="loadError" class="empty-state">
      <h2>{{ loadError }}</h2>
      <NuxtLink class="btn btn-secondary" to="/problems">Back to Problems</NuxtLink>
    </div>
    <template v-else-if="problem">
      <header class="app-header" style="display: block">
        <div class="eyebrow">Edit entry / refine</div>
        <h1>Update documentation</h1>
        <p>Keep the fix accurate as your understanding improves.</p>
      </header>
      <AppProblemForm :existing="problem" @submit="onSubmit" @cancel="navigateTo(`/problems/${problem!.id}`)" />
    </template>
  </div>
</template>
