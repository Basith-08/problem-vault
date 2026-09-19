<script setup lang="ts">
const mobileOpen = ref(false)
const user = useInfrastructureUser()
const auth = useAuthService()

const userName = computed(
  () =>
    user.value?.user_metadata?.full_name ||
    user.value?.user_metadata?.name ||
    user.value?.email?.split('@')[0] ||
    'Developer',
)
const avatarUrl = computed(() => user.value?.user_metadata?.avatar_url || '')
const initials = computed(() => userName.value.slice(0, 2).toUpperCase())
async function logout() {
  await auth.signOut()
  await navigateTo('/login')
}
function closeMobile() {
  mobileOpen.value = false
}
</script>

<template>
  <div class="app-layout">
    <header class="mobile-header">
      <NuxtLink class="brand" to="/dashboard"><span class="brand-mark">PV</span><span>ProblemVault</span></NuxtLink>
      <button class="icon-btn" type="button" aria-label="Open navigation" @click="mobileOpen = !mobileOpen">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" width="18">
          <path d="M4 7h16M4 12h16M4 17h16" />
        </svg>
      </button>
    </header>
    <aside class="app-sidebar" aria-label="Workspace navigation">
      <NuxtLink class="brand" to="/dashboard"><span class="brand-mark">PV</span><span>ProblemVault</span></NuxtLink>
      <div class="sidebar-label">Workspace</div>
      <nav class="sidebar-nav">
        <NuxtLink to="/dashboard"
          ><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
            <path d="M4 13h6V4H4v9Zm0 7h6v-4H4v4Zm10 0h6v-9h-6v9Zm0-16v4h6V4h-6Z" /></svg
          >Dashboard</NuxtLink
        >
        <NuxtLink to="/problems"
          ><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
            <path d="M5 4h14v16H5zM8 8h8M8 12h8M8 16h5" /></svg
          >Problems</NuxtLink
        >
        <NuxtLink to="/settings"
          ><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
            <path d="M12 15.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7Z" />
            <path
              d="m19.4 15 .1.1a1.8 1.8 0 0 1-2.6 2.6l-.1-.1a1.8 1.8 0 0 0-3 .9v.2a1.8 1.8 0 0 1-3.6 0v-.2a1.8 1.8 0 0 0-3-.9l-.1.1a1.8 1.8 0 0 1-2.6-2.6l.1-.1a1.8 1.8 0 0 0-.9-3h-.2a1.8 1.8 0 0 1 0-3.6h.2a1.8 1.8 0 0 0 .9-3l-.1-.1A1.8 1.8 0 0 1 7.2 2.7l.1.1a1.8 1.8 0 0 0 3-.9v-.2a1.8 1.8 0 0 1 3.6 0v.2a1.8 1.8 0 0 0 3 .9l.1-.1a1.8 1.8 0 0 1 2.6 2.6l-.1.1a1.8 1.8 0 0 0 .9 3h.2a1.8 1.8 0 0 1 0 3.6h-.2a1.8 1.8 0 0 0-.9 3Z"
            /></svg
          >Settings</NuxtLink
        >
      </nav>
      <div class="sidebar-bottom">
        <div class="profile-row">
          <span class="avatar"
            ><img v-if="avatarUrl" :src="avatarUrl" alt="" /><span v-else>{{ initials }}</span></span
          >
          <div>
            <div class="profile-name">{{ userName }}</div>
            <div class="profile-email">{{ user?.email }}</div>
          </div>
        </div>
        <button class="sidebar-action" type="button" @click="logout">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" width="17">
            <path d="M10 17l5-5-5-5M15 12H3M21 4v16" /></svg
          >Logout
        </button>
      </div>
    </aside>
    <div v-if="mobileOpen" class="modal-backdrop" @click.self="closeMobile">
      <aside
        class="app-sidebar"
        style="display: flex; width: 270px; min-width: 270px; height: 100%; margin-right: auto"
        aria-label="Mobile navigation"
      >
        <div style="display: flex; justify-content: space-between; align-items: center">
          <NuxtLink class="brand" to="/dashboard" @click="closeMobile"
            ><span class="brand-mark">PV</span><span>ProblemVault</span></NuxtLink
          ><button class="icon-btn" aria-label="Close navigation" @click="closeMobile">×</button>
        </div>
        <div class="sidebar-label">Workspace</div>
        <nav class="sidebar-nav">
          <NuxtLink to="/dashboard" @click="closeMobile">Dashboard</NuxtLink>
          <NuxtLink to="/problems" @click="closeMobile">Problems</NuxtLink>
          <NuxtLink to="/settings" @click="closeMobile">Settings</NuxtLink>
        </nav>
        <div class="sidebar-bottom">
          <button class="sidebar-action" type="button" @click="logout">Logout</button>
        </div>
      </aside>
    </div>
    <main class="app-main">
      <div class="app-content">
        <slot />
      </div>
    </main>
  </div>
</template>
