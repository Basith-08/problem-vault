<template>
  <div class="public-layout">
    <nav class="public-nav" aria-label="Public documentation navigation">
      <NuxtLink class="brand" to="/">
        <span class="brand-mark">PV</span>
        <span>ProblemVault</span>
      </NuxtLink>
      <div class="public-nav-actions">
        <NuxtLink to="/public/problems">Explore Documentation</NuxtLink>
        <NuxtLink class="btn btn-dark" to="/login">Sign In</NuxtLink>
      </div>
    </nav>
    <slot />
  </div>
</template>
