<script setup lang="ts">
definePageMeta({ layout: 'app', middleware: 'auth' })
const vm = useProfileViewModel()
const auth = useAuthService()
const activeSection = ref<'profile' | 'account'>('profile')
const newPassword = ref('')
const confirmPassword = ref('')
const passwordError = ref('')
const passwordMessage = ref('')
const isUpdatingPassword = ref(false)
let sectionObserver: IntersectionObserver | undefined

function scrollToSection(section: 'profile' | 'account') {
  activeSection.value = section
  document.getElementById(section)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

async function updatePassword() {
  passwordError.value = ''
  passwordMessage.value = ''
  if (newPassword.value.length < 8) {
    passwordError.value = 'Password must be at least 8 characters.'
    return
  }
  if (newPassword.value !== confirmPassword.value) {
    passwordError.value = 'Passwords do not match.'
    return
  }
  isUpdatingPassword.value = true
  const { error } = await auth.updatePassword(newPassword.value)
  if (error) passwordError.value = 'We could not update your password. Please try again.'
  else {
    passwordMessage.value = 'Password updated.'
    newPassword.value = ''
    confirmPassword.value = ''
  }
  isUpdatingPassword.value = false
}

onMounted(() => {
  sectionObserver = new IntersectionObserver(
    (entries) => {
      const visible = entries.find((entry) => entry.isIntersecting)
      if (visible?.target.id === 'profile' || visible?.target.id === 'account') activeSection.value = visible.target.id
    },
    { rootMargin: '-90px 0px -55% 0px', threshold: 0 },
  )
  document.querySelectorAll<HTMLElement>('.settings-section').forEach((section) => sectionObserver?.observe(section))
})
onBeforeUnmount(() => sectionObserver?.disconnect())
async function logout() {
  await auth.signOut()
  await navigateTo('/login')
}
</script>

<template>
  <div>
    <header class="app-header">
      <div>
        <div class="eyebrow">Workspace / account</div>
        <h1>Settings</h1>
        <p>Manage your profile and account access.</p>
      </div>
    </header>
    <div class="settings-grid">
      <nav class="settings-nav" aria-label="Settings sections">
        <button type="button" :class="{ active: activeSection === 'profile' }" @click="scrollToSection('profile')">
          Profile</button
        ><button type="button" :class="{ active: activeSection === 'account' }" @click="scrollToSection('account')">
          Account
        </button>
      </nav>
      <div>
        <section id="profile" class="settings-section">
          <h2>Profile</h2>
          <p>This is how your name appears on public documentation.</p>
          <div v-if="vm.isLoading" class="empty-state">Loading profile…</div>
          <template v-else
            ><div class="profile-preview">
              <span class="avatar"
                ><img v-if="vm.profile?.avatar_url" :src="vm.profile.avatar_url" alt="" /><span v-else>{{
                  (vm.displayName || vm.user?.email || 'D').slice(0, 2).toUpperCase()
                }}</span></span
              >
              <div>
                <strong>{{ vm.displayName || 'Your name' }}</strong>
                <div class="muted" style="font-size: 0.78rem">{{ vm.user?.email }}</div>
              </div>
            </div>
            <div class="field">
              <label for="display-name">Name</label
              ><input
                id="display-name"
                v-model="vm.displayName"
                class="app-input"
                type="text"
                maxlength="80"
                placeholder="Your name"
              />
            </div>
            <div style="display: flex; align-items: center; gap: 14px; margin-top: 18px">
              <button class="btn btn-primary" type="button" :disabled="vm.isSaving" @click="vm.save">
                {{ vm.isSaving ? 'Saving…' : 'Save Changes' }}</button
              ><span v-if="vm.message" class="field-hint" role="status">{{ vm.message }}</span
              ><span v-if="vm.error" class="field-error" role="alert">{{ vm.error }}</span>
            </div></template
          >
        </section>
        <section id="account" class="settings-section">
          <h2>Account</h2>
          <p>Manage the email and password used to access your vault.</p>
          <div class="field">
            <label for="account-email">Email</label
            ><input id="account-email" class="app-input" type="email" :value="vm.user?.email || ''" disabled />
          </div>
          <form class="password-form" novalidate @submit.prevent="updatePassword">
            <div class="field">
              <label for="new-password">New password</label
              ><input
                id="new-password"
                v-model="newPassword"
                class="app-input"
                type="password"
                autocomplete="new-password"
                minlength="8"
                placeholder="At least 8 characters"
                required
              />
            </div>
            <div class="field">
              <label for="confirm-password">Confirm password</label
              ><input
                id="confirm-password"
                v-model="confirmPassword"
                class="app-input"
                type="password"
                autocomplete="new-password"
                minlength="8"
                placeholder="Repeat your password"
                required
              />
            </div>
            <div v-if="passwordError" class="form-top-error" role="alert">{{ passwordError }}</div>
            <div v-if="passwordMessage" class="form-success" role="status">{{ passwordMessage }}</div>
            <button class="btn btn-primary" type="submit" :disabled="isUpdatingPassword">
              {{ isUpdatingPassword ? 'Updating…' : 'Update Password' }}
            </button>
          </form>
          <div class="account-divider" />
          <button class="btn btn-secondary" type="button" @click="logout">Log Out</button>
        </section>
      </div>
    </div>
  </div>
</template>
