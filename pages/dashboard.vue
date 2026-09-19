<script setup lang="ts">
definePageMeta({ layout: 'app', middleware: 'auth' })
const vm = useDashboardViewModel()
</script>

<template>
  <div>
    <header class="app-header">
      <div>
        <div class="eyebrow">Workspace / overview</div>
        <h1>Dashboard</h1>
        <p>Your technical knowledge at a glance.</p>
      </div>
      <div class="app-header-actions">
        <NuxtLink class="btn btn-primary" to="/problems/new">+ New Problem</NuxtLink>
      </div>
    </header>
    <div v-if="vm.error" class="form-top-error" role="alert">{{ vm.error }}</div>
    <div class="stats-grid" aria-label="Problem statistics">
      <div class="stat">
        <div class="stat-label">Total Problems</div>
        <div v-if="vm.isLoading" class="stat-value">—</div>
        <div v-else class="stat-value">{{ vm.stats.total }}</div>
      </div>
      <div class="stat">
        <div class="stat-label">Public</div>
        <div v-if="vm.isLoading" class="stat-value">—</div>
        <div v-else class="stat-value">{{ vm.stats.public }}</div>
      </div>
      <div class="stat">
        <div class="stat-label">Private</div>
        <div v-if="vm.isLoading" class="stat-value">—</div>
        <div v-else class="stat-value">{{ vm.stats.private }}</div>
      </div>
    </div>
    <section>
      <div class="section-title">
        <h2>Recent problems</h2>
        <NuxtLink class="text-link" to="/problems">View all →</NuxtLink>
      </div>
      <div v-if="vm.isLoading" class="problem-list">
        <div v-for="n in 3" :key="n" class="problem-row">
          <div>
            <div class="skeleton" style="width: 45%; height: 16px" />
            <div class="skeleton" style="width: 80%; height: 12px; margin-top: 12px" />
          </div>
        </div>
      </div>
      <div v-else-if="!vm.problems.length" class="empty-state">
        <div class="empty-glyph">↗</div>
        <h2>No problems yet.</h2>
        <p>Start documenting the technical problems you've already solved.</p>
        <NuxtLink class="btn btn-primary" to="/problems/new">Create Your First Problem</NuxtLink>
      </div>
      <div v-else class="problem-list">
        <AppProblemCard v-for="problem in vm.problems" :key="problem.id" :problem="problem" />
      </div>
    </section>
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
