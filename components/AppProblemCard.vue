<script setup lang="ts">
import type { Problem } from '~/shared/types/domain'
import { formatRelativeDate } from '~/shared/utils/dates'
defineProps<{ problem: Problem }>()
</script>

<template>
  <NuxtLink class="problem-row" :to="`/problems/${problem.id}`">
    <div>
      <h3>{{ problem.title }}</h3>
      <p>{{ problem.problem }}</p>
      <div class="row-tags">
        <span v-for="tag in problem.tags" :key="tag.id" class="tag">{{ tag.normalized_name }}</span>
      </div>
    </div>
    <div class="problem-meta">
      <span class="badge" :class="problem.visibility === 'PUBLIC' ? 'badge-public' : 'badge-private'">{{
        problem.visibility === 'PUBLIC' ? 'Public' : 'Private'
      }}</span
      ><span>{{ formatRelativeDate(problem.updated_at) }}</span>
    </div>
  </NuxtLink>
</template>
