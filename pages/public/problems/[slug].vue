<script setup lang="ts">
import { formatDate } from '~/shared/utils/dates'
definePageMeta({ layout: 'public' })
const route = useRoute()
const service = useProblemService()
const config = useRuntimeConfig()
const { data: problem, pending: isLoading } = await useAsyncData(`public-problem-${String(route.params.slug)}`, () =>
  service.getPublic(String(route.params.slug)),
)
useSeoMeta({
  title: () => (problem.value ? `${problem.value.title} — ProblemVault` : 'Documentation — ProblemVault'),
  description: () => problem.value?.problem || 'Technical documentation from ProblemVault.',
})
useHead(() => ({
  link: [{ rel: 'canonical', href: `${config.public.siteUrl}/public/problems/${String(route.params.slug)}` }],
}))
</script>

<template>
  <main v-if="isLoading" class="not-found"><p>Loading documentation…</p></main>
  <main v-else-if="!problem" class="not-found">
    <div>
      <div class="empty-glyph">?</div>
      <h1>Documentation not found.</h1>
      <p>This documentation may be private, deleted, or the link may be incorrect.</p>
      <NuxtLink class="btn btn-dark" to="/">Back to ProblemVault</NuxtLink>
    </div>
  </main>
  <main v-else class="public-doc">
    <article>
      <header class="detail-header">
        <div class="eyebrow">Public documentation / field note</div>
        <h1>{{ problem.title }}</h1>
        <div class="detail-meta">
          <span class="badge badge-public">Public</span><span>Updated {{ formatDate(problem.updated_at) }}</span
          ><span v-for="tag in problem.tags" :key="tag.id" class="tag">{{ tag.normalized_name }}</span>
        </div>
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
  </main>
</template>
