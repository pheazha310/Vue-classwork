<template>
  <section class="hero">
    <div class="hero-copy">
      <p class="section-label">Welcome</p>
      <h2>Build a clean SPA with routing that feels instant.</h2>
      <p class="lede">
        This practice app shows basic navigation, active links, a dynamic project detail page,
        and a friendly fallback for bad URLs.
      </p>

      <div class="actions">
        <RouterLink to="/projects" class="button button-primary">View Projects</RouterLink>
        <RouterLink to="/about" class="button button-secondary">About the Site</RouterLink>
      </div>
    </div>

    <aside class="hero-panel">
      <p class="panel-title">What is included</p>
      <ul class="checklist">
        <li>Home, About, Projects routes</li>
        <li>Active navigation states</li>
        <li>Dynamic detail pages with route params</li>
        <li>404 handling for unknown paths</li>
      </ul>
    </aside>
  </section>
</template>
