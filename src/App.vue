<script setup>
    import UserCard from './UserCard.vue'
</script>

<template>
  <UserCard
      name="Alice"
      role="Admin"
      :points="95"
  />
  <UserCard
    name="Bob"
  />
</template>


