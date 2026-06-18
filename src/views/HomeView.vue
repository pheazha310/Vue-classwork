<template>
  <section class="hero-card">
    <p class="eyebrow">Vue Router Practice Exercise</p>
    <h2>Browse the CineCatalog movie collection</h2>
    <p class="lead">
      Navigate between pages with the router, inspect dynamic movie routes, and
      use the genre filter to narrow the list.
    </p>

    <div class="feature-grid">
      <article class="feature">
        <strong>Route links</strong>
        <span>Use the nav to switch pages without a full reload.</span>
      </article>
      <article class="feature">
        <strong>Dynamic detail</strong>
        <span>Open a movie detail page with `/movies/:id`.</span>
      </article>
      <article class="feature">
        <strong>Guarded watchlist</strong>
        <span>Toggle the login button to access protected content.</span>
      </article>
    </div>
  </section>
</template>

<style scoped>
.hero-card {
  padding: clamp(24px, 4vw, 40px);
  border: 1px solid rgba(18, 31, 54, 0.1);
  border-radius: 28px;
  background:
    radial-gradient(circle at top right, rgba(249, 115, 22, 0.14), transparent 34%),
    radial-gradient(circle at bottom left, rgba(37, 99, 235, 0.15), transparent 28%),
    rgba(255, 255, 255, 0.82);
  box-shadow: 0 24px 60px rgba(20, 28, 45, 0.08);
}

.eyebrow {
  margin: 0 0 10px;
  font-size: 0.78rem;
  font-weight: 800;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: #c2410c;
}

h2 {
  margin: 0;
  max-width: 14ch;
  font-size: clamp(2.2rem, 6vw, 4rem);
  line-height: 0.98;
  letter-spacing: -0.06em;
}

.lead {
  max-width: 62ch;
  margin: 18px 0 0;
  color: #48566b;
  line-height: 1.7;
}

.feature-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 16px;
  margin-top: 28px;
}

.feature {
  padding: 18px;
  border-radius: 20px;
  background: rgba(255, 255, 255, 0.7);
  border: 1px solid rgba(18, 31, 54, 0.08);
}

.feature strong {
  display: block;
  margin-bottom: 8px;
}

.feature span {
  color: #56657a;
  line-height: 1.6;
}

@media (max-width: 760px) {
  .feature-grid {
    grid-template-columns: 1fr;
  }
}
</style>
