export default defineNuxtConfig({
  // Keep the existing root-level pages, components, and composables on Nuxt 4.
  srcDir: '.',
  compatibilityDate: '2024-12-01',
  devtools: { enabled: false },
  css: ['~/assets/css/main.css'],
  modules: ['@nuxtjs/supabase', '@vueuse/nuxt'],
  // Fallback for Nuxt's server-only manifest import. Without this, Vite can
  // try to pre-transform the unused virtual import after a production build.
  alias: {
    '#app-manifest': 'unenv/runtime/mock/empty',
  },
  typescript: {
    strict: true,
    typeCheck: true,
  },
  runtimeConfig: {
    public: {
      siteUrl: process.env.NUXT_PUBLIC_SITE_URL || 'http://localhost:3000',
    },
  },
  supabase: {
    redirect: false,
    url: process.env.NUXT_PUBLIC_SUPABASE_URL,
    key: process.env.NUXT_PUBLIC_SUPABASE_KEY,
    cookieOptions: {
      maxAge: 60 * 60 * 24 * 7,
      sameSite: 'lax',
      secure: process.env.NODE_ENV === 'production',
    },
  },
  app: {
    head: {
      title: 'ProblemVault — Technical Knowledge Base',
      meta: [
        { name: 'description', content: 'Document technical problems once. Reuse the solution whenever you need it.' },
        { name: 'theme-color', content: '#101716' },
      ],
      link: [{ rel: 'icon', href: '/favicon.svg', type: 'image/svg+xml' }],
    },
  },
})
