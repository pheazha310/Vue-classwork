<template>
  <div>
    <PostCard 
      v-for="p in post" 
      :key="p.id"
      :id="p.id"
      :title="p.title"
      :nbLike="p.nbLike"
      @like="increasNBLike"
    />
  </div>
</template>

<script setup>
import PostCard from "./PostCard.vue";
import {ref} from "vue";

const increasNBLike = (payload) => {
  post.value.forEach(post => {
    if (post.id === payload.id){
      post.nbLike++;
    }
  });
}

const post = ref ([
  {id:1, title: "Hello world", nbLike: 1},
  {id:2, title: "Hello world", nbLike: 2},
  {id:3, title: "Hello world", nbLike: 3}
])


</script>

<style lang="scss" scoped>

</style>