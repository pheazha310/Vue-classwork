<template>
  <div>
    <h3>{{ props.title }}</h3>
    <p>Likes: {{ props.nbLike }}</p>
    <button @click="handleLike()" class="bg-gray-200 px-4 py-2 rounded-1">Like</button>
  </div>
</template>

<script setup>
import { defineProps } from 'vue';

const emits = defineEmits(["like"]);
const handleLike = () => {
  emits("like", {id: props.id});
}

const props = defineProps({
  id: {
    type: Number,
    required: false
  },
  title: {
    type: String,
    required: true
  },
  nbLike: {
    type: Number,
    default:0
  }
})
</script>

<style lang="scss" scoped>

</style>