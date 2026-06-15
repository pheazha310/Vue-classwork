<template>
  <div class="app">
    <h1>Our Products</h1>

    <div class="card-grid">

      <!-- Card 1: NEW badge -->
      <ProductCard>
        <!-- Badge slot -->
        <template #badge>
          <span class="badge badge--new">NEW</span>
        </template>

        <!-- Default slot with scoped slot: { liked } -->
        <template #default="{ liked }">
          <div class="product-info">
            <h2 class="product-name">
              Wireless Headphones
              <span v-if="liked" class="heart-icon">❤️</span>
            </h2>
            <p class="product-desc">
              Immersive sound with 40-hour battery life and active noise cancellation.
            </p>
            <p class="product-price">$129.99</p>
          </div>
        </template>

        <!-- Actions slot -->
        <template #actions>
          <button class="btn btn--primary">Add to Cart</button>
          <button class="btn btn--secondary">Wishlist</button>
        </template>
      </ProductCard>

      <!-- Card 2: SALE badge -->
      <ProductCard>
        <template #badge>
          <span class="badge badge--sale">SALE</span>
        </template>

        <template #default="{ liked }">
          <div class="product-info">
            <h2 class="product-name">
              Mechanical Keyboard
              <span v-if="liked" class="heart-icon">❤️</span>
            </h2>
            <p class="product-desc">
              Tactile switches, RGB backlighting, and a compact TKL layout.
            </p>
            <p class="product-price">
              <span class="price-old">$99.99</span>
              <span class="price-sale">$74.99</span>
            </p>
          </div>
        </template>

        <template #actions>
          <button class="btn btn--primary">Add to Cart</button>
          <button class="btn btn--secondary">Wishlist</button>
        </template>
      </ProductCard>

      <!-- Card 3: No badge, but liked = true demo -->
      <ProductCard>
        <!-- No badge on this card — slot simply won't render -->

        <template #default="{ liked }">
          <div class="product-info">
            <h2 class="product-name">
              Ergonomic Mouse
              <!-- liked is false by default; toggle logic could be added -->
              <span v-if="liked" class="heart-icon">❤️</span>
            </h2>
            <p class="product-desc">
              Contoured grip designed for all-day comfort. Works on any surface.
            </p>
            <p class="product-price">$59.99</p>
          </div>
        </template>

        <template #actions>
          <button class="btn btn--primary">Add to Cart</button>
          <button class="btn btn--secondary">Wishlist</button>
        </template>
      </ProductCard>

    </div>
  </div>
</template>

<script setup>
import ProductCard from './ProductCard.vue'
</script>

<style>
/* ---------- reset / global ---------- */
*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

body {
  font-family: 'Segoe UI', system-ui, sans-serif;
  background: #f4f6fb;
  color: #1a1a2e;
}

/* ---------- app layout ---------- */
.app {
  max-width: 960px;
  margin: 0 auto;
  padding: 48px 24px;
}

.app h1 {
  font-size: 2rem;
  font-weight: 700;
  margin-bottom: 32px;
  color: #1a1a2e;
}

.card-grid {
  display: flex;
  flex-wrap: wrap;
  gap: 28px;
}

/* ---------- badge variants ---------- */
.badge {
  display: inline-block;
  padding: 4px 10px;
  border-radius: 20px;
  font-size: 0.7rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.badge--new  { background: #4caf82; color: #fff; }
.badge--sale { background: #e74c3c; color: #fff; }

/* ---------- product info ---------- */
.product-info { display: flex; flex-direction: column; gap: 8px; }

.product-name {
  font-size: 1.1rem;
  font-weight: 700;
  color: #1a1a2e;
  display: flex;
  align-items: center;
  gap: 6px;
}

.heart-icon { font-size: 1rem; }

.product-desc {
  font-size: 0.875rem;
  color: #666;
  line-height: 1.5;
}

.product-price {
  font-size: 1rem;
  font-weight: 700;
  color: #1a1a2e;
  margin-top: 4px;
  display: flex;
  align-items: center;
  gap: 8px;
}

.price-old  { text-decoration: line-through; color: #aaa; font-weight: 400; }
.price-sale { color: #e74c3c; }

/* ---------- action buttons ---------- */
.btn {
  flex: 1;
  padding: 9px 14px;
  border: none;
  border-radius: 8px;
  font-size: 0.8rem;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.15s, transform 0.1s;
}

.btn:active { transform: scale(0.97); }

.btn--primary   { background: #4361ee; color: #fff; }
.btn--primary:hover { background: #3451d1; }

.btn--secondary { background: #e8ecff; color: #4361ee; }
.btn--secondary:hover { background: #d1d9ff; }
</style>