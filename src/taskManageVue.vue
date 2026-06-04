<template>
  <div>
    <div class="w-6/12 m-auto px-6 py-12 border mt-10 border-gray-300 rounded-xl">
      
      <h1 class="text-4xl font-bold text-center uppercase">
        Task Manager App
      </h1>

      <form class="mt-6">
        <label for="task-title">Task Title</label>

        <input
          id="task-title"
          type="text"
          class="px-4 py-2 w-full mt-2 border rounded"
          placeholder="Enter task title"
        />

        <select class="mt-4 px-4 py-2 border rounded w-full">
          <option disabled selected>Choose Priority</option>
          <option value="High">High</option>
          <option value="Medium">Medium</option>
          <option value="Low">Low</option>
        </select>
      </form>

      <button class="mt-4 px-4 py-2 bg-blue-500 text-white rounded">
        Add Task
      </button>

      <div class="mt-6">
        <p class="font-semibold">All Task List Below:</p>

        <button class="mt-2 px-4 py-2 bg-blue-500 text-white rounded">
          Create Task
        </button>
      </div>

    </div>
  </div>
</template>

<script setup lang="ts">
                                                                                                        
</script>

<style scoped>
</style>