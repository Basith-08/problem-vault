<script setup lang="ts">
definePageMeta({ layout: 'app', middleware: 'auth' })
const vm = useProblemsViewModel()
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
  <div>
    <header class="app-header">
      <div>
        <div class="eyebrow">Workspace / library</div>
        <h1>Problems</h1>
        <p>Your documented technical problems.</p>
      </div>
      <div class="app-header-actions">
        <NuxtLink class="btn btn-primary" to="/problems/new">+ New Problem</NuxtLink>
      </div>
    </header>
    <div class="workspace-toolbar">
      <div class="search-wrap">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <circle cx="11" cy="11" r="6.5" />
          <path d="m16 16 5 5" /></svg
        ><label class="sr-only" for="problem-search">Search problems</label
        ><input
          id="problem-search"
          v-model="vm.filters.search"
          class="app-input"
          type="search"
          placeholder="Search problems, technologies, or solutions…"
        />
      </div>
      <label class="sr-only" for="problem-sort">Sort problems</label
      ><select id="problem-sort" v-model="vm.filters.sort" class="app-select" style="width: auto">
        <option value="updated_at">Recently Updated</option>
        <option value="created_at">Recently Created</option>
        <option value="title">Title</option>
      </select>
    </div>
    <div class="tabs" role="tablist">
      <button
        class="tab"
        :class="{ active: vm.filters.visibility === 'ALL' }"
        type="button"
        @click="vm.filters.visibility = 'ALL'"
      >
        All</button
      ><button
        class="tab"
        :class="{ active: vm.filters.visibility === 'PRIVATE' }"
        type="button"
        @click="vm.filters.visibility = 'PRIVATE'"
      >
        Private</button
      ><button
        class="tab"
        :class="{ active: vm.filters.visibility === 'PUBLIC' }"
        type="button"
        @click="vm.filters.visibility = 'PUBLIC'"
      >
        Public
      </button>
    </div>
    <div class="filters">
      <button class="filter-chip" :class="{ active: !vm.filters.tag }" type="button" @click="vm.filters.tag = ''">
        All tags</button
      ><button
        v-for="tag in tags.slice(0, 8)"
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
    <div v-if="vm.isLoading" class="problem-list">
      <div v-for="n in 4" :key="n" class="problem-row">
        <div>
          <div class="skeleton" style="width: 35%; height: 16px" />
          <div class="skeleton" style="width: 70%; height: 12px; margin-top: 12px" />
        </div>
      </div>
    </div>
    <div v-else-if="!vm.problems.length" class="empty-state">
      <div class="empty-glyph">⌕</div>
      <h2>No matching problems.</h2>
      <p>Try a different search or start documenting a new solution.</p>
      <NuxtLink class="btn btn-primary" to="/problems/new">Create a Problem</NuxtLink>
    </div>
    <div v-else class="problem-list">
      <AppProblemCard v-for="problem in vm.problems" :key="problem.id" :problem="problem" />
    </div>
  </div>
</template>

<style scoped>
.skeleton {
  border-radius: 4px;
  background: linear-gradient(90deg, #e5e9e2 25%, #f1f3ec 50%, #e5e9e2 75%);
  background-size: 200% 100%;
  animation: shimmer 1.4s infinite;
}

@keyframes shimmer {
  to {
    background-position: -200% 0;
  }
}
</style>
