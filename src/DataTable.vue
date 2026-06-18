<template>
  <div class="datatable-wrapper">
    <table class="datatable">
      <!-- THEAD: named slot per column header -->
      <thead>
        <tr>
          <th v-for="col in columns" :key="col.key">
            <!-- Named slot: "{col.key}-header", fallback to col.label -->
            <slot :name="`${col.key}-header`" :column="col">
              {{ col.label }}
            </slot>
          </th>
        </tr>
      </thead>

      <!-- TBODY: scoped slot per cell -->
      <tbody>
        <tr v-for="(item, rowIndex) in items" :key="rowIndex">
          <td v-for="col in columns" :key="col.key">
            <!--
              Named + scoped slot: "{col.key}"
              Exposes: item (full row object) and value (cell value)
              Fallback: plain text render
            -->
            <slot
              :name="col.key"
              :item="item"
              :value="item[col.key]"
              :column="col"
            >
              {{ item[col.key] }}
            </slot>
          </td>
        </tr>

        <!-- Empty state -->
        <tr v-if="!items.length">
          <td :colspan="columns.length" class="empty-cell">
            No data available.
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script setup>
defineProps({
  items: {
    type: Array,
    default: () => []
  },
  columns: {
    type: Array, // Array of { key: string, label: string }
    default: () => []
  }
})
</script>

<style scoped>
.datatable-wrapper {
  overflow-x: auto;
  border-radius: 10px;
  box-shadow: 0 2px 16px rgba(0,0,0,0.10);
}

.datatable {
  width: 100%;
  border-collapse: collapse;
  font-size: 0.9rem;
  background: #fff;
}

/* Header */
.datatable thead tr {
  background: #1e2235;
  color: #e2e8f0;
  text-align: left;
}

.datatable th {
  padding: 14px 18px;
  font-weight: 600;
  font-size: 0.8rem;
  letter-spacing: 0.05em;
  text-transform: uppercase;
  border-bottom: 2px solid #4361ee;
  white-space: nowrap;
}

/* Body */
.datatable tbody tr {
  border-bottom: 1px solid #f0f0f0;
  transition: background 0.15s;
}

.datatable tbody tr:last-child { border-bottom: none; }
.datatable tbody tr:hover { background: #f7f9ff; }

.datatable td {
  padding: 13px 18px;
  color: #2d3748;
  vertical-align: middle;
}

/* Empty state */
.empty-cell {
  text-align: center;
  color: #aaa;
  padding: 32px !important;
}
</style>
