<script setup lang="ts">
import type { Problem } from '~/shared/types/domain'
import { formatDate } from '~/shared/utils/dates'
definePageMeta({ layout: 'app', middleware: 'auth' })
const route = useRoute()
const user = useInfrastructureUser()
const service = useProblemService()
const problem = ref<Problem | null>(null)
const isLoading = ref(true)
const error = ref('')
const showDelete = ref(false)
const isDeleting = ref(false)
const isChangingVisibility = ref(false)
const notice = ref('')
const isEditRoute = computed(() => route.name === 'problems-id-edit')
const isOwner = computed(() => Boolean(problem.value && user.value && problem.value.owner_id === user.value.id))
let stopViewWatch: (() => void) | undefined

async function loadProblem() {
  if (!user.value || isEditRoute.value) return
  isLoading.value = true
  error.value = ''
  try {
    problem.value = await service.get(String(route.params.id))
    if (!problem.value) error.value = 'This problem is private or no longer exists.'
  } catch (err) {
    error.value = err instanceof Error ? err.message : 'We could not load this problem.'
  } finally {
    isLoading.value = false
  }
}

onMounted(() => {
  stopViewWatch = watch([user, isEditRoute], () => void loadProblem(), { immediate: true })
})
onBeforeUnmount(() => stopViewWatch?.())
async function toggleVisibility() {
  if (!problem.value || !isOwner.value) return
  isChangingVisibility.value = true
  notice.value = ''
  try {
    const next = problem.value.visibility === 'PUBLIC' ? 'PRIVATE' : 'PUBLIC'
    problem.value = await service.update(problem.value.id, {
      title: problem.value.title,
      problem: problem.value.problem,
      context: problem.value.context,
      root_cause: problem.value.root_cause,
      investigation: problem.value.investigation,
      solution: problem.value.solution,
      visibility: next,
      tags: problem.value.tags.map((tag) => tag.normalized_name),
    })
    notice.value = next === 'PUBLIC' ? 'Problem is now public.' : 'Problem is now private.'
  } catch (err) {
    notice.value = err instanceof Error ? err.message : 'We could not change visibility.'
  } finally {
    isChangingVisibility.value = false
  }
}
async function deleteProblem() {
  if (!problem.value) return
  isDeleting.value = true
  try {
    await service.remove(problem.value.id)
    await navigateTo('/problems')
  } catch (err) {
    error.value = err instanceof Error ? err.message : 'We could not delete this problem.'
    showDelete.value = false
  } finally {
    isDeleting.value = false
  }
}
async function copyLink() {
  if (!problem.value) return
  await navigator.clipboard.writeText(`${window.location.origin}/public/problems/${problem.value.slug}`)
  notice.value = 'Public link copied.'
}
</script>

<template>
  <NuxtPage v-if="isEditRoute" />
  <template v-else>
    <div v-if="isLoading" class="empty-state">Loading problem…</div>
    <div v-else-if="error" class="empty-state">
      <div class="empty-glyph">!</div>
      <h2>{{ error }}</h2>
      <NuxtLink class="btn btn-secondary" to="/problems">Back to Problems</NuxtLink>
    </div>
    <article v-else-if="problem">
      <NuxtLink class="back-link" to="/problems">← Back to Problems</NuxtLink>
      <header class="detail-header">
        <div class="eyebrow">Document / {{ problem.visibility === 'PUBLIC' ? 'shared' : 'private' }}</div>
        <h1>{{ problem.title }}</h1>
        <div class="detail-meta">
          <span class="badge" :class="problem.visibility === 'PUBLIC' ? 'badge-public' : 'badge-private'">{{
            problem.visibility === 'PUBLIC' ? 'Public' : 'Private'
          }}</span
          ><span>Updated {{ formatDate(problem.updated_at) }}</span
          ><span v-for="tag in problem.tags" :key="tag.id" class="tag">{{ tag.normalized_name }}</span>
        </div>
        <div v-if="isOwner" class="detail-actions">
          <NuxtLink class="btn btn-secondary" :to="`/problems/${problem.id}/edit`">Edit Problem</NuxtLink
          ><button class="btn btn-secondary" type="button" :disabled="isChangingVisibility" @click="toggleVisibility">
            {{
              isChangingVisibility ? 'Updating…' : problem.visibility === 'PUBLIC' ? 'Make Private' : 'Make Public'
            }}</button
          ><button v-if="problem.visibility === 'PUBLIC'" class="btn btn-secondary" type="button" @click="copyLink">
            Copy Public Link</button
          ><button class="btn btn-danger" type="button" @click="showDelete = true">Delete Problem</button>
        </div>
        <p v-if="notice" class="field-hint" style="margin-top: 14px" role="status">
          {{ notice }}
        </p>
      </header>
      <div class="detail-content">
        <div class="content-block">
          <h2>Problem</h2>
          <p>{{ problem.problem }}</p>
        </div>
        <div v-if="problem.context" class="content-block">
          <h2>Context</h2>
          <p>{{ problem.context }}</p>
        </div>
        <div v-if="problem.root_cause" class="content-block">
          <h2>Root Cause</h2>
          <p>{{ problem.root_cause }}</p>
        </div>
        <div v-if="problem.investigation" class="content-block">
          <h2>Investigation</h2>
          <p>{{ problem.investigation }}</p>
        </div>
        <div class="content-block solution">
          <h2>Solution</h2>
          <p>{{ problem.solution }}</p>
        </div>
      </div>
    </article>
    <div v-if="showDelete" class="modal-backdrop" role="presentation" @click.self="showDelete = false">
      <div class="modal" role="dialog" aria-modal="true" aria-labelledby="delete-title">
        <h2 id="delete-title">Delete this problem?</h2>
        <p>This action cannot be undone. The public link will stop working immediately.</p>
        <div class="modal-actions">
          <button class="btn btn-secondary" type="button" @click="showDelete = false">Cancel</button
          ><button class="btn btn-danger" type="button" :disabled="isDeleting" @click="deleteProblem">
            {{ isDeleting ? 'Deleting…' : 'Delete Problem' }}
          </button>
        </div>
      </div>
    </div>
  </template>
</template>
