<script setup lang="ts">
useSeoMeta({
  title: 'ProblemVault — Technical Knowledge Base for Developers',
  description: 'Document technical problems once. Reuse the solution whenever you need it.',
})
const user = useInfrastructureUser()
</script>

<template>
  <header class="marketing-nav">
    <div class="container marketing-nav-inner">
      <NuxtLink class="brand" to="/"><span class="brand-mark">PV</span><span>ProblemVault</span></NuxtLink>
      <nav class="marketing-links" aria-label="Main navigation">
        <a href="#features">Features</a><a href="#how-it-works">How It Works</a
        ><NuxtLink to="/public/problems">Explore</NuxtLink>
      </nav>
      <div class="marketing-nav-actions" :class="{ 'has-user': user }">
        <NuxtLink class="btn btn-secondary marketing-login-action" :to="user ? '/dashboard' : '/login'">{{
          user ? 'Open Vault' : 'Login'
        }}</NuxtLink
        ><NuxtLink class="btn btn-primary marketing-start-action" to="/login"
          >Get Started <span aria-hidden="true">↗</span></NuxtLink
        >
      </div>
    </div>
  </header>
  <main>
    <section class="hero">
      <div class="container hero-inner">
        <div class="hero-copy">
          <div class="eyebrow">Technical knowledge base / 01</div>
          <h1>Remember every problem <em>you’ve solved.</em></h1>
          <p>
            Document the hard-won details behind your fixes, then find them again when the same problem comes back
            around.
          </p>
          <div class="hero-actions">
            <NuxtLink class="btn btn-primary" to="/login">Start Documenting <span>↗</span></NuxtLink
            ><a class="btn btn-secondary" href="#example">Explore Documentation <span>↓</span></a>
          </div>
          <div class="hero-note"><span></span> Built for the problems that took more than one search</div>
        </div>
        <div class="vault-visual" aria-label="A visual map of connected technical knowledge">
          <span class="visual-label">your knowledge graph / live</span><i class="graph-line one" /><i
            class="graph-line two"
          /><i class="graph-line three" /><i class="graph-line four" /><span class="graph-node main">YOUR VAULT</span
          ><span class="graph-node small a">SQL</span><span class="graph-node small b">API</span
          ><span class="graph-node small c">OPS</span><span class="graph-node small d">AUTH</span
          ><span class="visual-count">04 connected threads</span>
        </div>
      </div>
    </section>
    <section id="features" class="marketing-section">
      <div class="container">
        <div class="section-heading">
          <div>
            <div class="eyebrow">Why ProblemVault / 02</div>
            <h2>Turn scattered fixes into a system you can trust.</h2>
          </div>
          <p>
            The useful part of a solution is not just the final command. Keep the context, reasoning, and trade-offs
            together.
          </p>
        </div>
        <div class="feature-grid">
          <article class="feature">
            <span class="feature-number">01 / Capture</span>
            <h3>Write it while it’s fresh</h3>
            <p>Record what broke, what you tried, and what actually worked before the details fade.</p>
          </article>
          <article class="feature">
            <span class="feature-number">02 / Organize</span>
            <h3>Keep the signal close</h3>
            <p>Use focused tags and a clean structure so every entry stays useful six months from now.</p>
          </article>
          <article class="feature">
            <span class="feature-number">03 / Reuse</span>
            <h3>Search the memory</h3>
            <p>Find the exact title, symptom, or solution when an old problem reappears.</p>
          </article>
        </div>
      </div>
    </section>
    <section id="how-it-works" class="marketing-section workflow-section">
      <div class="container">
        <div class="section-heading">
          <div>
            <div class="eyebrow">The workflow / 03</div>
            <h2>Document once. Reuse often.</h2>
          </div>
          <p>A small habit that compounds with every incident, experiment, and production fix.</p>
        </div>
        <div class="workflow">
          <article class="workflow-step">
            <span class="step-icon">01</span>
            <h3>Document</h3>
            <p>Make the hard-won context searchable.</p>
          </article>
          <article class="workflow-step">
            <span class="step-icon">02</span>
            <h3>Organize</h3>
            <p>Give the answer a home and a few useful tags.</p>
          </article>
          <article class="workflow-step">
            <span class="step-icon">03</span>
            <h3>Search</h3>
            <p>Filter by the symptom, stack, or visibility.</p>
          </article>
          <article class="workflow-step">
            <span class="step-icon">04</span>
            <h3>Share</h3>
            <p>Turn a private note into a public reference.</p>
          </article>
        </div>
      </div>
    </section>
    <section id="example" class="marketing-section example-section">
      <div class="container example-layout">
        <div>
          <div class="eyebrow">Example documentation / 04</div>
          <h2>The answer is more than a command.</h2>
          <p>
            A good entry preserves the trail that led you there. That is what makes it reusable for your future self —
            or the next person on the team.
          </p>
          <NuxtLink class="text-link" to="/public/problems">Explore public documentation →</NuxtLink>
        </div>
        <article class="doc-preview">
          <span class="badge badge-public">Public reference</span>
          <h3>PostgreSQL Connection Timeout in Production</h3>
          <div class="doc-preview-block">
            <strong>Problem</strong>
            <p>Application requests intermittently timed out while opening a PostgreSQL connection.</p>
          </div>
          <div class="doc-preview-block">
            <strong>Root cause</strong>
            <p>The connection pool was too large for the database instance.</p>
          </div>
          <div class="doc-preview-block">
            <strong>Solution</strong>
            <p>Reduced the pool size, added a timeout, and released connections in a finally block.</p>
          </div>
        </article>
      </div>
    </section>
    <section class="final-cta">
      <div class="container final-cta-inner">
        <div>
          <div class="eyebrow">Start with the last problem you solved / 05</div>
          <h2>Make your future self faster.</h2>
        </div>
        <div>
          <p>Your technical memory deserves a home that is as thoughtful as the solution.</p>
          <NuxtLink class="btn btn-dark" to="/login">Open ProblemVault <span>↗</span></NuxtLink>
        </div>
      </div>
    </section>
  </main>
  <footer class="marketing-footer">
    <div class="container footer-inner">
      <NuxtLink class="brand" to="/"><span class="brand-mark">PV</span><span>ProblemVault</span></NuxtLink>
      <div class="footer-links">
        <span>Technical knowledge, kept close.</span><a href="#features">Features</a
        ><a href="#how-it-works">How it works</a>
      </div>
    </div>
  </footer>
</template>
