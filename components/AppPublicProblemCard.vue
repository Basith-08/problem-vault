<script setup lang="ts">
import type { Problem } from '~/shared/types/domain'
import { formatRelativeDate } from '~/shared/utils/dates'
defineProps<{ problem: Problem }>()
</script>

<template>
  <NuxtLink class="public-problem-card" :to="`/public/problems/${problem.slug}`">
    <div class="public-problem-card-top">
      <span class="badge badge-public">Public</span
      ><span class="public-problem-date">{{ formatRelativeDate(problem.updated_at) }}</span>
    </div>
    <h2>{{ problem.title }}</h2>
    <p>{{ problem.problem }}</p>
    <div class="row-tags">
      <span v-for="tag in problem.tags" :key="tag.id" class="tag">{{ tag.normalized_name }}</span>
    </div>
    <span class="public-problem-link">Read documentation <span aria-hidden="true">↗</span></span>
  </NuxtLink>
</template>
