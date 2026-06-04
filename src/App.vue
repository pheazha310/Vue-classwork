<template>
  <div class="container">
    <h1>💰 Personal Finance Tracker</h1>

    <!-- Add Transaction -->
    <div class="form">
      <input
        v-model="description"
        placeholder="Description"
      />

      <input
        v-model.number="amount"
        type="number"
        placeholder="Amount"
      />

      <select v-model="type">
        <option value="income">Income</option>
        <option value="expense">Expense</option>
      </select>

      <button @click="addTransaction">
        Add
      </button>
    </div>

    <!-- Budget -->
    <div class="budget-section">
      <label>Budget Limit</label>
      <input
        type="number"
        v-model.number="budgetLimit"
      />
    </div>

    <!-- Summary -->
    <div class="summary">
      <h3>Total Income: ${{ totalIncome }}</h3>
      <h3>Total Expenses: ${{ totalExpenses }}</h3>
      <h2>Balance: ${{ balance }}</h2>
      <h3>{{ budgetStatus }}</h3>
    </div>

    <!-- Progress Bar -->
    <div class="progress-container">
      <div
        class="progress-bar"
        :style="{ width: expensePercentage + '%' }"
      >
        {{ expensePercentage }}%
      </div>
    </div>

    <!-- Filter -->
    <div class="filter">
      <select v-model="filterType">
        <option value="all">All</option>
        <option value="income">Income</option>
        <option value="expense">Expense</option>
      </select>
    </div>

    <!-- Transactions -->
    <ul>
      <li
        v-for="transaction in filteredTransactions"
        :key="transaction.id"
      >
        {{ transaction.desc }}

        - ${{ transaction.amount }}

        <span :class="transaction.type">
          {{ transaction.type }}
        </span>

        <button @click="deleteTransaction(transaction.id)">
          Delete
        </button>
      </li>
    </ul>

    <button class="clear" @click="clearAll">
      Clear All
    </button>

    <!-- Category Summary -->
    <div class="summary-box">
      <h3>Category Summary</h3>

      <p>
        Income: ${{ categorySummary.income }}
      </p>

      <p>
        Expense: ${{ categorySummary.expense }}
      </p>
    </div>

    <!-- Notification Log -->
    <div class="log">
      <h3>Notifications</h3>

      <ul>
        <li
          v-for="(log,index) in notificationLog"
          :key="index"
        >
          {{ log }}
        </li>
      </ul>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch } from "vue"

const description = ref("")
const amount = ref(0)
const type = ref("income")

const filterType = ref("all")

const budgetLimit = ref(1000)

const notificationLog = ref([])

const transactions = ref(
  JSON.parse(localStorage.getItem("transactions")) || []
)

function addTransaction() {
  if (!description.value || amount.value <= 0) return

  transactions.value.push({
    id: Date.now(),
    desc: description.value,
    amount: amount.value,
    type: type.value,
    date: new Date().toISOString()
  })

  description.value = ""
  amount.value = 0
}

function deleteTransaction(id) {
  transactions.value =
    transactions.value.filter(
      item => item.id !== id
    )
}

function clearAll() {
  transactions.value = []
}

const filteredTransactions = computed(() => {
  if (filterType.value === "all") {
    return transactions.value
  }

  return transactions.value.filter(
    t => t.type === filterType.value
  )
})

const totalIncome = computed(() => {
  return transactions.value
    .filter(t => t.type === "income")
    .reduce((sum, t) => sum + t.amount, 0)
})

const totalExpenses = computed(() => {
  return transactions.value
    .filter(t => t.type === "expense")
    .reduce((sum, t) => sum + t.amount, 0)
})

const balance = computed(() => {
  return totalIncome.value - totalExpenses.value
})

const isOverBudget = computed(() => {
  return totalExpenses.value > budgetLimit.value
})

const expensePercentage = computed(() => {
  if (budgetLimit.value === 0) return 0

  return Math.min(
    Math.round(
      (totalExpenses.value /
        budgetLimit.value) * 100
    ),
    100
  )
})



const categorySummary = computed(() => ({
  income: totalIncome.value,
  expense: totalExpenses.value
}))

const budgetStatus = computed(() => {
  return isOverBudget.value
    ? "⚠️ Over Budget"
    : "✅ Within Budget"
})

watch(
  transactions,
  value => {
    localStorage.setItem(
      "transactions",
      JSON.stringify(value)
    )
  },
  { deep: true }
)

watch(balance, value => {
  if (value < 0) {
    alert("Balance is negative!")
  }
})

watch(isOverBudget, value => {
  if (value) {
    notificationLog.value.push(
      `Budget exceeded at ${new Date().toLocaleTimeString()}`
    )
  }
})
</script>

<style>
.container {
  max-width: 900px;
  margin: auto;
  font-family: Arial;
}

.form {
  display: flex;
  gap: 10px;
  margin-bottom: 20px;
}

.summary {
  margin: 20px 0;
}

.progress-container {
  height: 30px;
  background: #ddd;
  border-radius: 10px;
  overflow: hidden;
}

.progress-bar {
  height: 100%;
  background: crimson;
  color: white;
  text-align: center;
  line-height: 30px;
}

.income {
  color: green;
  font-weight: bold;
}

.expense {
  color: red;
  font-weight: bold;
}

.clear {
  margin-top: 20px;
}

.log {
  margin-top: 30px;
}
</style>