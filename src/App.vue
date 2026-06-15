<script setup>
    import PageLayout from './PageLayout.vue'
</script>

<template>
  <!-- <BaseCard>
    <h2>Hello</h2>
  </BaseCard> -->
  <PageLayout>
    <template #header>
        <nav>
            Home| About| Contact
        </nav>
        <article>
            <h1>Welcome</h1>
            <p>Page body</p>
        </article>
    </template> 
    <template #footer>
        <p>
            2026 my app vue
        </p>
    </template>
</PageLayout>
</template>


