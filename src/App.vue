<template>
  <div id="app">
    <nav>
      <RouterLink to="/">Home Page</RouterLink>
      <RouterLink to="/about">About Page</RouterLink>
      <RouterLink to="/contact">Contact Page</RouterLink>
    </nav>

    <div>
      <RouterView />
    </div>
  </div>
</template>

<script setup>

</script>

<style>

</style>