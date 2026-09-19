<script setup lang="ts">
import type { Problem } from '~/shared/types/domain'
const props = defineProps<{ existing?: Problem | null }>()
const emit = defineEmits<{ submit: [problem: Problem]; cancel: [] }>()
const vm = useProblemFormViewModel(toRef(props, 'existing'))
const tagInput = ref('')
function onTagKeydown(event: KeyboardEvent) {
  if (event.key === 'Enter' || event.key === ',') {
    event.preventDefault()
    vm.addTag(tagInput.value)
    tagInput.value = ''
  }
}
async function submit() {
  const result = await vm.submit()
  if (result) emit('submit', result)
}
</script>

<template>
  <form class="form-card" novalidate @submit.prevent="submit">
    <div v-if="vm.submitError" class="form-top-error" role="alert">
      {{ vm.submitError }}
    </div>
    <div class="field">
      <label for="problem-title">Problem Title <span aria-hidden="true">*</span></label
      ><input
        id="problem-title"
        v-model="vm.draft.title"
        class="app-input"
        type="text"
        maxlength="180"
        placeholder="e.g. PostgreSQL connection timeout in production"
        :aria-invalid="Boolean(vm.errors.title)"
        :aria-describedby="vm.errors.title ? 'title-error' : undefined"
      /><span v-if="vm.errors.title" id="title-error" class="field-error">{{ vm.errors.title }}</span>
    </div>
    <div class="field">
      <label for="problem-description">What happened? <span aria-hidden="true">*</span></label
      ><textarea
        id="problem-description"
        v-model="vm.draft.problem"
        class="app-textarea"
        placeholder="Describe the failure, symptom, or unexpected behavior."
        :aria-invalid="Boolean(vm.errors.problem)"
      /><span v-if="vm.errors.problem" class="field-error">{{ vm.errors.problem }}</span>
    </div>
    <div class="form-row">
      <div class="field">
        <label for="problem-context">Context</label
        ><textarea
          id="problem-context"
          v-model="vm.draft.context"
          class="app-textarea"
          placeholder="Where and when did this happen?"
        />
      </div>
      <div class="field">
        <label for="problem-root">Root Cause</label
        ><textarea
          id="problem-root"
          v-model="vm.draft.root_cause"
          class="app-textarea"
          placeholder="What was actually causing it?"
        />
      </div>
    </div>
    <div class="field">
      <label for="problem-investigation">Investigation</label
      ><textarea
        id="problem-investigation"
        v-model="vm.draft.investigation"
        class="app-textarea"
        placeholder="What did you check, test, or rule out?"
      />
    </div>
    <div class="field">
      <label for="problem-solution">Solution <span aria-hidden="true">*</span></label
      ><textarea
        id="problem-solution"
        v-model="vm.draft.solution"
        class="app-textarea"
        placeholder="What fixed the issue? Include commands or decisions worth remembering."
        :aria-invalid="Boolean(vm.errors.solution)"
      /><span v-if="vm.errors.solution" class="field-error">{{ vm.errors.solution }}</span>
    </div>
    <div class="field">
      <label for="problem-tags">Tags</label>
      <div class="tag-input">
        <span v-for="tag in vm.draft.tags" :key="tag" class="tag"
          >{{ tag }}
          <button class="tag-remove" type="button" :aria-label="`Remove ${tag}`" @click="vm.removeTag(tag)">
            ×
          </button></span
        ><input
          id="problem-tags"
          v-model="tagInput"
          type="text"
          placeholder="Add a tag and press Enter"
          @keydown="onTagKeydown"
        />
      </div>
      <span class="field-hint">Use a few concrete technologies or contexts.</span>
    </div>
    <div class="field">
      <label>Visibility</label>
      <div class="visibility-options">
        <button
          class="visibility-option"
          :class="{ active: vm.draft.visibility === 'PRIVATE' }"
          type="button"
          @click="vm.setVisibility('PRIVATE')"
        >
          <strong>Private</strong><span>Only you can read this.</span></button
        ><button
          class="visibility-option"
          :class="{ active: vm.draft.visibility === 'PUBLIC' }"
          type="button"
          @click="vm.setVisibility('PUBLIC')"
        >
          <strong>Public</strong><span>Anyone with the link can read it.</span>
        </button>
      </div>
    </div>
    <div class="form-actions">
      <button class="btn btn-secondary" type="button" @click="emit('cancel')">Cancel</button
      ><button class="btn btn-primary" type="submit" :disabled="vm.isSubmitting">
        {{ vm.isSubmitting ? 'Saving…' : vm.isEdit ? 'Save Changes' : 'Save Problem' }}
      </button>
    </div>
  </form>
</template>
