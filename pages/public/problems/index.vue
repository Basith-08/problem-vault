<script setup lang="ts">
definePageMeta({ layout: 'public' })
useSeoMeta({
  title: 'Explore Documentation — ProblemVault',
  description: 'Search public technical problems and solutions shared by developers.',
})
const vm = usePublicProblemsViewModel()
const tagRepository = useTagRepository()
const tags = ref<{ id: string; name: string; normalized_name: string }[]>([])
onMounted(async () => {
  try {
    tags.value = await tagRepository.list()
  } catch {
    /* tag suggestions are optional */
  }
})
</script>

<template>
  <main class="public-explore">
    <header class="public-explore-header">
      <div>
        <div class="eyebrow">Community knowledge / explore</div>
        <h1>Find the fix before you repeat the problem.</h1>
        <p>Browse technical problems and solutions shared publicly by developers.</p>
      </div>
    </header>
    <div class="public-explore-toolbar">
      <div class="search-wrap">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <circle cx="11" cy="11" r="6.5" />
          <path d="m16 16 5 5" /></svg
        ><label class="sr-only" for="public-search">Search public documentation</label
        ><input
          id="public-search"
          v-model="vm.filters.search"
          class="app-input"
          type="search"
          placeholder="Search problems, technologies, or solutions…"
        />
      </div>
      <label class="sr-only" for="public-sort">Sort documentation</label
      ><select id="public-sort" v-model="vm.filters.sort" class="app-select" style="width: auto">
        <option value="updated_at">Recently Updated</option>
        <option value="created_at">Recently Created</option>
        <option value="title">Title</option>
      </select>
    </div>
    <div class="filters">
      <button class="filter-chip" :class="{ active: !vm.filters.tag }" type="button" @click="vm.filters.tag = ''">
        All topics</button
      ><button
        v-for="tag in tags.slice(0, 12)"
        :key="tag.id"
        class="filter-chip"
        :class="{ active: vm.filters.tag === tag.normalized_name }"
        type="button"
        @click="vm.filters.tag = tag.normalized_name"
      >
        {{ tag.name }}
      </button>
    </div>
    <div v-if="vm.error" class="form-top-error" role="alert">{{ vm.error }}</div>
    <div v-if="vm.isLoading" class="public-problem-grid" aria-busy="true">
      <div v-for="n in 6" :key="n" class="public-problem-skeleton" />
    </div>
    <div v-else-if="!vm.problems.length" class="empty-state">
      <div class="empty-glyph">⌕</div>
      <h2>No public documentation found.</h2>
      <p>Try another search, or check back when more developers share their fixes.</p>
    </div>
    <div v-else class="public-problem-grid">
      <AppPublicProblemCard v-for="problem in vm.problems" :key="problem.id" :problem="problem" />
    </div>
  </main>
</template>
