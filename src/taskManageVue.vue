<template>
  <div class="container">
    <h1>Task Manager</h1>

    <!-- Add Task Form -->
    <div class="form">
      <input
        v-model.trim="newTask"
        @keyup.enter="addTask"
        placeholder="Enter task..."
      />

      <select v-model="priority">
        <option value="Low">Low</option>
        <option value="Medium">Medium</option>
        <option value="High">High</option>
      </select>

      <button @click="addTask">Add Task</button>
    </div>

    <!-- Computed Property -->
    <p class="summary">
      {{ doneCount }} of {{ tasks.length }} done
    </p>

    <!-- Empty State -->
    <p v-if="tasks.length === 0">
      No tasks yet.
    </p>

    <!-- Task List -->
    <ul v-else>
      <li
        v-for="task in tasks"
        :key="task.id"
        class="task-item"
      >
        <div>
          <input
            type="checkbox"
            v-model="task.completed"
          />

          <span
            :class="{ completed: task.completed }"
          >
            {{ task.title }}
          </span>
        </div>

        <!-- Priority Badge -->
        <span
          class="badge"
          :class="{
            high: task.priority === 'High',
            medium: task.priority === 'Medium',
            low: task.priority === 'Low'
          }"
        >
          {{ task.priority }}
        </span>
      </li>
    </ul>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'

const newTask = ref('')
const priority = ref('Medium')

const tasks = ref([
  {
    id: 1,
    title: 'Learn Vue Directives',
    completed: true,
    priority: 'High'
  },
  {
    id: 2,
    title: 'Build Task Manager',
    completed: false,
    priority: 'Medium'
  }
])

const addTask = () => {
  if (!newTask.value) return

  tasks.value.push({
    id: Date.now(),
    title: newTask.value,
    completed: false,
    priority: priority.value
  })

  newTask.value = ''
  priority.value = 'Medium'
}

const doneCount = computed(() => {
  return tasks.value.filter(task => task.completed).length
})
</script>

<style>
* {
  box-sizing: border-box;
}

body {
  font-family: Arial, sans-serif;
  background: #f4f4f4;
}

.container {
  max-width: 700px;
  margin: 40px auto;
  background: white;
  padding: 24px;
  border-radius: 12px;
}

h1 {
  text-align: center;
}

.form {
  display: flex;
  gap: 10px;
  margin-bottom: 20px;
}

input[type="text"],
input {
  flex: 1;
  padding: 10px;
}

select {
  padding: 10px;
}

button {
  padding: 10px 16px;
  cursor: pointer;
}

.summary {
  font-weight: bold;
  margin-bottom: 20px;
}

.task-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px;
  margin-bottom: 10px;
  border: 1px solid #ddd;
  border-radius: 8px;
}

.completed {
  text-decoration: line-through;
  color: gray;
}

.badge {
  color: white;
  padding: 5px 10px;
  border-radius: 20px;
  font-size: 12px;
  font-weight: bold;
}

.high {
  background: #e53935;
}

.medium {
  background: #fb8c00;
}

.low {
  background: #43a047;
}
</style>