<script setup lang="ts">
import type { Problem } from '~/shared/types/domain'
definePageMeta({ layout: 'app', middleware: 'auth' })
async function onSubmit(problem: Problem) {
  await navigateTo(`/problems/${problem.id}`)
}
</script>

<template>
  <div class="form-layout">
    <NuxtLink class="back-link" to="/problems">← Back to Problems</NuxtLink>
    <header class="app-header" style="display: block">
      <div class="eyebrow">New entry / capture</div>
      <h1>Document a problem</h1>
      <p>Keep the context that makes a solution reusable.</p>
    </header>
    <AppProblemForm @submit="onSubmit" @cancel="navigateTo('/problems')" />
  </div>
</template>
