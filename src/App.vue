<template>
  <div class="app">
    <h1>👥 User Management</h1>

    <DataTable :items="users" :columns="columns">

      <!-- ① name column cell: bold value -->
      <template #name="{ value }">
        <strong>{{ value }}</strong>
      </template>

      <!-- ② status column cell: green/red badge -->
      <template #status="{ value }">
        <span :class="['badge', value === 'Active' ? 'badge--active' : 'badge--inactive']">
          {{ value }}
        </span>
      </template>

      <!-- ③ status-header slot: add icon before label -->
      <template #status-header="{ column }">
        <span class="header-with-icon">🔘 {{ column.label }}</span>
      </template>

      <!-- ④ BONUS: actions column cell -->
      <template #actions="{ item }">
        <div class="action-buttons">
          <button class="btn btn--edit" @click="handleEdit(item)">✏️ Edit</button>
          <button class="btn btn--delete" @click="handleDelete(item)">🗑️ Delete</button>
        </div>
      </template>

    </DataTable>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import DataTable from './DataTable.vue'

const users = ref([
  { id: 1, name: 'Alice Nguyen',   role: 'Admin',    status: 'Active'   },
  { id: 2, name: 'Bob Martin',     role: 'Editor',   status: 'Inactive' },
  { id: 3, name: 'Carol Smith',    role: 'Viewer',   status: 'Active'   },
  { id: 4, name: 'David Lee',      role: 'Editor',   status: 'Active'   },
  { id: 5, name: 'Eva Kowalski',   role: 'Admin',    status: 'Inactive' },
])

const columns = [
  { key: 'id',      label: 'ID'      },
  { key: 'name',    label: 'Name'    },
  { key: 'role',    label: 'Role'    },
  { key: 'status',  label: 'Status'  },
  { key: 'actions', label: 'Actions' },
]

function handleEdit(item) {
  alert(`Edit user: ${item.name}`)
}

function handleDelete(item) {
  if (confirm(`Delete ${item.name}?`)) {
    users.value = users.value.filter(u => u.id !== item.id)
  }
}
</script>

<style>
*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

body {
  font-family: 'Segoe UI', system-ui, sans-serif;
  background: #f4f6fb;
  color: #1a1a2e;
  min-height: 100vh;
}

.app {
  max-width: 900px;
  margin: 0 auto;
  padding: 48px 24px;
}

.app h1 {
  font-size: 1.8rem;
  font-weight: 700;
  margin-bottom: 28px;
  color: #1a1a2e;
}

.badge {
  display: inline-block;
  padding: 3px 10px;
  border-radius: 20px;
  font-size: 0.75rem;
  font-weight: 700;
  letter-spacing: 0.05em;
}

.badge--active   { background: #d4f5e2; color: #1a7a4a; }
.badge--inactive { background: #fde8e8; color: #c0392b; }

.header-with-icon {
  display: flex;
  align-items: center;
  gap: 5px;
}

.action-buttons {
  display: flex;
  gap: 8px;
}

.btn {
  padding: 5px 11px;
  border: none;
  border-radius: 6px;
  font-size: 0.78rem;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.15s, transform 0.1s;
}

.btn:active { transform: scale(0.96); }

.btn--edit   { background: #e8ecff; color: #4361ee; }
.btn--edit:hover { background: #d1d9ff; }

.btn--delete { background: #fde8e8; color: #c0392b; }
.btn--delete:hover { background: #fad0d0; }
</style>