<script setup lang="ts">
definePageMeta({ layout: false, middleware: 'guest' })
useSeoMeta({ title: 'Sign in — ProblemVault', description: 'Access your technical knowledge vault.' })
const auth = useAuthService()
const mode = ref<'signin' | 'signup'>('signin')
const email = ref('')
const password = ref('')
const confirmPassword = ref('')
const isLoading = ref(false)
const error = ref('')
const success = ref('')
const isSignup = computed(() => mode.value === 'signup')
function setMode(nextMode: 'signin' | 'signup') {
  mode.value = nextMode
  error.value = ''
  success.value = ''
}
async function login() {
  error.value = ''
  success.value = ''
  if (!email.value.trim() || !password.value) {
    error.value = 'Enter your email and password.'
    return
  }
  if (isSignup.value && password.value !== confirmPassword.value) {
    error.value = 'Passwords do not match.'
    return
  }
  if (password.value.length < 8) {
    error.value = 'Password must be at least 8 characters.'
    return
  }
  isLoading.value = true
  const result = isSignup.value
    ? await auth.signUpWithPassword(email.value.trim(), password.value)
    : await auth.signInWithPassword(email.value.trim(), password.value)
  if (result.error) {
    error.value = isSignup.value
      ? 'We could not create your account. Check your details and try again.'
      : 'Email or password is incorrect.'
  } else if (isSignup.value && !result.data.session) {
    success.value = 'Account created. Check your email to confirm your account, then sign in.'
    mode.value = 'signin'
    password.value = ''
    confirmPassword.value = ''
  } else {
    await navigateTo('/dashboard')
  }
  isLoading.value = false
}
</script>

<template>
  <main class="login-page">
    <div class="login-art">
      <div class="login-art-grid" />
      <NuxtLink class="brand" to="/"><span class="brand-mark">PV</span><span>ProblemVault</span></NuxtLink>
      <div class="login-quote">
        <span class="eyebrow">A calmer place for hard problems</span>
        <p>“The fastest way to solve a recurring problem is to remember how you solved it last time.”</p>
        <span class="mono" style="color: #718a7e; font-size: 0.68rem">— problemvault / field note 001</span>
      </div>
    </div>
    <section class="login-panel">
      <div class="login-panel-inner">
        <NuxtLink class="back-link" to="/">← Back to home</NuxtLink>
        <div class="eyebrow">Your technical memory</div>
        <h1>{{ isSignup ? 'Create your vault' : 'Welcome back' }}</h1>
        <p>
          {{ isSignup ? 'Start keeping the solutions you want to remember.' : 'Sign in to your ProblemVault account.' }}
        </p>
        <div class="auth-switcher" role="tablist" aria-label="Authentication mode">
          <button type="button" :class="{ active: !isSignup }" @click="setMode('signin')">Sign in</button
          ><button type="button" :class="{ active: isSignup }" @click="setMode('signup')">Create account</button>
        </div>
        <form class="auth-form" @submit.prevent="login">
          <div class="field">
            <label for="auth-email">Email</label
            ><input
              id="auth-email"
              v-model="email"
              class="app-input"
              type="email"
              autocomplete="email"
              placeholder="you@example.com"
              required
            />
          </div>
          <div class="field">
            <label for="auth-password">Password</label
            ><input
              id="auth-password"
              v-model="password"
              class="app-input"
              type="password"
              :autocomplete="isSignup ? 'new-password' : 'current-password'"
              placeholder="At least 8 characters"
              minlength="8"
              required
            />
          </div>
          <div v-if="isSignup" class="field">
            <label for="auth-confirm-password">Confirm password</label
            ><input
              id="auth-confirm-password"
              v-model="confirmPassword"
              class="app-input"
              type="password"
              autocomplete="new-password"
              placeholder="Repeat your password"
              minlength="8"
              required
            />
          </div>
          <button class="auth-btn" type="submit" :disabled="isLoading">
            <span>{{
              isLoading ? (isSignup ? 'Creating…' : 'Signing in…') : isSignup ? 'Create account' : 'Continue with email'
            }}</span
            ><span aria-hidden="true" style="margin-left: auto">↗</span>
          </button>
        </form>
        <div v-if="error" class="form-top-error" role="alert">{{ error }}</div>
        <div v-if="success" class="form-success" role="status">{{ success }}</div>
        <div class="login-foot">
          {{ isSignup ? 'Use an email address you can access to confirm your account.' : 'New here?' }}
          <button class="inline-action" type="button" @click="setMode(isSignup ? 'signin' : 'signup')">
            {{ isSignup ? 'Sign in instead' : 'Create an account' }}
          </button>
        </div>
      </div>
    </section>
  </main>
</template>

<style scoped>
.login-page {
  min-height: 100vh;
  display: grid;
  grid-template-columns: 1.1fr 0.9fr;
  background: var(--ink);
  color: var(--paper);
}
.login-art {
  position: relative;
  display: flex;
  flex-direction: column;
  padding: 38px max(34px, 8vw);
  overflow: hidden;
  background: var(--ink);
}
.login-art-grid {
  position: absolute;
  inset: 0;
  opacity: 0.32;
  background-image:
    linear-gradient(rgba(203, 243, 108, 0.1) 1px, transparent 1px),
    linear-gradient(90deg, rgba(203, 243, 108, 0.1) 1px, transparent 1px);
  background-size: 42px 42px;
  mask-image: linear-gradient(135deg, black, transparent 75%);
}
.login-art .brand,
.login-quote {
  position: relative;
  z-index: 1;
}
.login-quote {
  max-width: 420px;
  margin-top: auto;
  padding-bottom: 9vh;
}
.login-quote p {
  margin: 17px 0 20px;
  font-size: clamp(2rem, 3.7vw, 4rem);
  line-height: 1.03;
  letter-spacing: -0.07em;
}
.login-panel {
  display: grid;
  place-items: center;
  background: var(--paper);
  color: var(--ink);
}
.login-panel-inner {
  width: min(370px, calc(100% - 48px));
}
.login-panel h1 {
  margin: 16px 0 8px;
  font-size: 2.8rem;
  line-height: 1;
  letter-spacing: -0.07em;
}
.login-panel p {
  margin: 0 0 29px;
  color: #718078;
  font-size: 0.9rem;
}
.auth-switcher {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 4px;
  padding: 4px;
  margin-bottom: 20px;
  border-radius: 9px;
  background: #e8ece5;
}
.auth-switcher button {
  border: 0;
  border-radius: 6px;
  padding: 9px 6px;
  background: transparent;
  color: #718078;
  font-size: 0.76rem;
}
.auth-switcher button.active {
  background: var(--paper);
  color: var(--ink);
  font-weight: 600;
  box-shadow: 0 2px 7px rgba(16, 23, 22, 0.08);
}
.auth-form {
  display: grid;
  gap: 16px;
}
.auth-btn {
  display: flex;
  align-items: center;
  width: 100%;
  min-height: 52px;
  gap: 12px;
  border: 1px solid transparent;
  border-radius: 9px;
  padding: 0 16px;
  background: var(--ink);
  color: var(--paper);
  font-weight: 600;
  transition:
    transform 0.2s,
    box-shadow 0.2s;
}
.auth-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 12px 25px rgba(16, 23, 22, 0.16);
}
.form-success {
  padding: 11px 13px;
  border-radius: 8px;
  background: #e8f4c8;
  color: #4e6e20;
  font-size: 0.82rem;
}
.inline-action {
  border: 0;
  padding: 0;
  background: transparent;
  color: #617d29;
  font-size: inherit;
  text-decoration: underline;
}
.login-foot {
  margin-top: 44px;
  padding-top: 17px;
  border-top: 1px solid var(--line);
  color: #7c8982;
  font-size: 0.74rem;
  line-height: 1.5;
}
@media (max-width: 700px) {
  .login-page {
    grid-template-columns: 1fr;
  }
  .login-art {
    min-height: 300px;
    padding: 24px;
  }
  .login-quote {
    padding-bottom: 0;
  }
  .login-quote p {
    font-size: 2.25rem;
  }
  .login-panel {
    min-height: calc(100vh - 300px);
    padding: 55px 0;
  }
}
</style>
