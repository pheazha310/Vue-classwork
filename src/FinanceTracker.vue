<script setup>
import { ref, computed, watch, onMounted } from 'vue'

// ============================================================================
// 1. Reactive State
// ============================================================================
const transactions = ref([])
const filterType = ref('all') // 'all', 'income', 'expense'
const budgetLimit = ref(1000)

// Form inputs
const newDesc = ref('')
const newAmount = ref(null)
const newType = ref('income')

// Logs for budget notifications
const notificationLog = ref([])

// Load initial data from localStorage if available
onMounted(() => {
  const savedTransactions = localStorage.getItem('personal_finance_transactions')
  if (savedTransactions) {
    try {
      const parsedTransactions = JSON.parse(savedTransactions)
      transactions.value = Array.isArray(parsedTransactions)
        ? parsedTransactions.map((transaction) => ({
          ...transaction,
          amount: Number(transaction.amount),
        }))
        : []
    } catch (error) {
      console.warn('Unable to restore saved transactions.', error)
      transactions.value = []
    }
  }
})

// ============================================================================
// 2. Computed Properties (8 Total)
// ============================================================================

// 1. filteredTransactions
const filteredTransactions = computed(() => {
  if (filterType.value === 'all') return transactions.value
  return transactions.value.filter(t => t.type === filterType.value)
})

// 2. totalIncome
const totalIncome = computed(() => {
  return transactions.value
    .filter(t => t.type === 'income')
    .reduce((sum, t) => sum + t.amount, 0)
})

// 3. totalExpenses
const totalExpenses = computed(() => {
  return transactions.value
    .filter(t => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0)
})

// 4. balance (income - expenses)
const balance = computed(() => {
  return totalIncome.value - totalExpenses.value
})

// 5. isOverBudget (expenses > limit)
const isOverBudget = computed(() => {
  return totalExpenses.value > budgetLimit.value
})

// 6. expensePercentage (capped at 100%)
const expensePercentage = computed(() => {
  if (budgetLimit.value <= 0) return 0
  const percentage = (totalExpenses.value / budgetLimit.value) * 100
  return Math.min(percentage, 100)
})

// 7. budgetStatus label string
const budgetStatus = computed(() => {
  if (isOverBudget.value) {
    return `Over Budget! Warning: Exceeded by $${(totalExpenses.value - budgetLimit.value).toFixed(2)}`
  }
  return `Safe: $${(budgetLimit.value - totalExpenses.value).toFixed(2)} remaining of your limit.`
})

const budgetRemaining = computed(() => budgetLimit.value - totalExpenses.value)

const budgetTone = computed(() => {
  if (isOverBudget.value) return 'danger'
  if (expensePercentage.value >= 80) return 'warning'
  return 'safe'
})

const statusToneClasses = computed(() => {
  if (budgetTone.value === 'danger') {
    return 'border-rose-200 bg-rose-50 text-rose-700'
  }

  if (budgetTone.value === 'warning') {
    return 'border-amber-200 bg-amber-50 text-amber-700'
  }

  return 'border-emerald-200 bg-emerald-50 text-emerald-700'
})

const progressBarClasses = computed(() => {
  if (budgetTone.value === 'danger') return 'bg-gradient-to-r from-rose-500 to-orange-500'
  if (budgetTone.value === 'warning') return 'bg-gradient-to-r from-amber-400 to-orange-500'
  return 'bg-gradient-to-r from-emerald-400 to-cyan-500'
})

// 8. categorySummary grouped totals
const categorySummary = computed(() => {
  const groups = [
    { key: 'income', label: 'Income', total: 0, count: 0 },
    { key: 'expense', label: 'Expense', total: 0, count: 0 },
  ]

  for (const transaction of transactions.value) {
    const group = groups.find(item => item.key === transaction.type)
    if (!group) continue

    group.total += Number(transaction.amount) || 0
    group.count += 1
  }

  return groups
})

// ============================================================================
// 3. Methods
// ============================================================================

// addTransaction(desc, amount, type)
const addTransaction = (desc, amount, type) => {
  const cleanDesc = String(desc ?? '').trim()
  const cleanAmount = Number(amount)
  const cleanType = type === 'expense' ? 'expense' : 'income'

  if (!cleanDesc || Number.isNaN(cleanAmount) || cleanAmount <= 0) {
    alert('Please enter a valid description and amount.')
    return
  }

  const transaction = {
    id: Date.now(),
    desc: cleanDesc,
    amount: cleanAmount,
    type: cleanType,
    date: new Date().toLocaleDateString()
  }

  transactions.value.push(transaction)

  // Reset fields
  newDesc.value = ''
  newAmount.value = null
}

const handleSubmit = () => {
  addTransaction(newDesc.value, newAmount.value, newType.value)
}

// deleteTransaction(id)
const deleteTransaction = (id) => {
  transactions.value = transactions.value.filter(t => t.id !== id)
}

// clearAll()
const clearAll = () => {
  if (confirm('Are you sure you want to clear all transactions?')) {
    transactions.value = []
  }
}

// ============================================================================
// 4. Watchers
// ============================================================================

// watch(transactions, {deep}) -> localStorage
watch(transactions, (newVal) => {
  localStorage.setItem('personal_finance_transactions', JSON.stringify(newVal))
}, { deep: true })

// watch(balance) -> warning if < 0
watch(balance, (newBalance) => {
  if (newBalance < 0) {
    console.warn(`Warning: Your total balance has dropped below 0! Current balance: $${newBalance}`)
  }
})

// watch(isOverBudget) -> notificationLog
watch(isOverBudget, (newValue, oldValue) => {
  if (newValue && !oldValue) {
    const time = new Date().toLocaleTimeString()
    notificationLog.value.unshift(`[${time}] System Alert: Monthly budget limit has been breached!`)
  }
})
</script>

<template>
  <div class="min-h-screen bg-slate-950 text-slate-100">
    <div class="absolute inset-0 -z-10 overflow-hidden">
      <div class="absolute left-1/2 top-0 h-72 w-72 -translate-x-1/2 rounded-full bg-cyan-500/20 blur-3xl"></div>
      <div class="absolute right-0 top-24 h-80 w-80 rounded-full bg-emerald-500/10 blur-3xl"></div>
      <div class="absolute bottom-0 left-0 h-96 w-96 rounded-full bg-indigo-500/10 blur-3xl"></div>
    </div>

    <div class="mx-auto flex min-h-screen w-full max-w-7xl flex-col gap-8 px-4 py-8 sm:px-6 lg:px-8">
      <header class="overflow-hidden rounded-[2rem] border border-white/10 bg-white/8 p-6 shadow-2xl shadow-slate-950/40 backdrop-blur-xl sm:p-8">
        <div class="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div class="max-w-2xl">
            <p class="mb-3 inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-400/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-cyan-200">
              Finance dashboard
            </p>
            <h1 class="text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-5xl">
              Personal Finance Tracker
            </h1>
            <p class="mt-4 max-w-xl text-sm leading-6 text-slate-300 sm:text-base">
              Track income, expenses, and budget pressure in one place. Add transactions, filter history, and keep a running log of budget warnings.
            </p>
          </div>

          <div class="grid grid-cols-1 gap-3 sm:grid-cols-3 lg:min-w-[420px]">
            <div class="rounded-2xl border border-emerald-400/20 bg-emerald-400/10 px-4 py-3">
              <p class="text-xs uppercase tracking-[0.2em] text-emerald-200">Income</p>
              <p class="mt-1 text-2xl font-semibold text-white">${{ totalIncome.toFixed(2) }}</p>
            </div>
            <div class="rounded-2xl border border-rose-400/20 bg-rose-400/10 px-4 py-3">
              <p class="text-xs uppercase tracking-[0.2em] text-rose-200">Expenses</p>
              <p class="mt-1 text-2xl font-semibold text-white">${{ totalExpenses.toFixed(2) }}</p>
            </div>
            <div class="rounded-2xl border border-sky-400/20 bg-sky-400/10 px-4 py-3">
              <p class="text-xs uppercase tracking-[0.2em] text-sky-200">Balance</p>
              <p class="mt-1 text-2xl font-semibold text-white">${{ balance.toFixed(2) }}</p>
            </div>
          </div>
        </div>
      </header>

      <section class="grid gap-8 xl:grid-cols-[1.2fr_0.8fr]">
        <div class="space-y-8">
          <div class="rounded-[2rem] border border-white/10 bg-slate-900/80 p-6 shadow-2xl shadow-slate-950/30 backdrop-blur-xl sm:p-8">
            <div class="flex flex-col gap-6">
              <div class="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <h2 class="text-xl font-semibold text-white">Budget Configuration</h2>
                  <p class="mt-1 text-sm text-slate-400">Set a budget limit and watch expenses against that threshold.</p>
                </div>
                <div class="rounded-full border px-4 py-2 text-sm font-medium" :class="statusToneClasses">
                  Remaining: ${{ budgetRemaining.toFixed(2) }}
                </div>
              </div>

              <div class="grid gap-4 sm:grid-cols-[minmax(0,1fr)_180px]">
                <label class="block">
                  <span class="mb-2 block text-sm font-medium text-slate-300">Budget limit</span>
                  <input
                    id="limit"
                    v-model.number="budgetLimit"
                    type="number"
                    min="1"
                    class="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-4 text-lg text-white outline-none transition placeholder:text-slate-500 focus:border-cyan-400 focus:bg-white/10 focus:ring-2 focus:ring-cyan-400/30"
                  />
                </label>

                <div class="rounded-2xl border border-white/10 bg-white/5 px-4 py-4">
                  <p class="text-xs uppercase tracking-[0.2em] text-slate-400">Budget use</p>
                  <p class="mt-2 text-3xl font-semibold text-white">{{ expensePercentage.toFixed(0) }}%</p>
                </div>
              </div>

              <div class="space-y-3">
                <div class="h-4 overflow-hidden rounded-full bg-white/10">
                  <div
                    class="h-full rounded-full transition-all duration-500"
                    :class="progressBarClasses"
                    :style="{ width: `${expensePercentage}%` }"
                  ></div>
                </div>
                <p
                  class="rounded-2xl border px-4 py-3 text-sm leading-6"
                  :class="statusToneClasses"
                >
                  <span class="font-semibold">Status:</span> {{ budgetStatus }}
                </p>
              </div>
            </div>
          </div>

          <div class="grid gap-4 md:grid-cols-3">
            <article class="rounded-[1.75rem] border border-emerald-400/20 bg-gradient-to-br from-emerald-400/15 to-emerald-500/5 p-6 shadow-xl shadow-emerald-950/10">
              <div class="flex items-center justify-between">
                <p class="text-sm font-medium uppercase tracking-[0.2em] text-emerald-200">Total Income</p>
                <span class="rounded-full bg-emerald-400/15 px-2 py-1 text-xs font-semibold text-emerald-200">Inflow</span>
              </div>
              <p class="mt-4 text-3xl font-semibold text-white">${{ totalIncome.toFixed(2) }}</p>
              <p class="mt-2 text-sm text-emerald-100/80">{{ categorySummary[0].count }} income transaction{{ categorySummary[0].count === 1 ? '' : 's' }}</p>
            </article>

            <article class="rounded-[1.75rem] border border-rose-400/20 bg-gradient-to-br from-rose-400/15 to-rose-500/5 p-6 shadow-xl shadow-rose-950/10">
              <div class="flex items-center justify-between">
                <p class="text-sm font-medium uppercase tracking-[0.2em] text-rose-200">Total Expenses</p>
                <span class="rounded-full bg-rose-400/15 px-2 py-1 text-xs font-semibold text-rose-200">Outflow</span>
              </div>
              <p class="mt-4 text-3xl font-semibold text-white">${{ totalExpenses.toFixed(2) }}</p>
              <p class="mt-2 text-sm text-rose-100/80">{{ categorySummary[1].count }} expense transaction{{ categorySummary[1].count === 1 ? '' : 's' }}</p>
            </article>

            <article
              class="rounded-[1.75rem] border p-6 shadow-xl"
              :class="balance < 0 ? 'border-amber-400/20 bg-gradient-to-br from-amber-400/15 to-amber-500/5 shadow-amber-950/10' : 'border-sky-400/20 bg-gradient-to-br from-sky-400/15 to-sky-500/5 shadow-sky-950/10'"
            >
              <div class="flex items-center justify-between">
                <p class="text-sm font-medium uppercase tracking-[0.2em]" :class="balance < 0 ? 'text-amber-200' : 'text-sky-200'">Net Balance</p>
                <span class="rounded-full px-2 py-1 text-xs font-semibold" :class="balance < 0 ? 'bg-amber-400/15 text-amber-200' : 'bg-sky-400/15 text-sky-200'">
                  {{ balance < 0 ? 'Needs attention' : 'Healthy' }}
                </span>
              </div>
              <p class="mt-4 text-3xl font-semibold text-white">${{ balance.toFixed(2) }}</p>
              <p class="mt-2 text-sm text-white/70">
                {{ balance < 0 ? 'Your spending is ahead of your income.' : 'Income is staying ahead of spending.' }}
              </p>
            </article>
          </div>

          <div class="grid gap-8 lg:grid-cols-[1fr_1fr]">
            <section class="rounded-[2rem] border border-white/10 bg-slate-900/80 p-6 shadow-2xl shadow-slate-950/30 backdrop-blur-xl sm:p-8">
              <div class="flex items-start justify-between gap-4">
                <div>
                  <h2 class="text-xl font-semibold text-white">Add Transaction</h2>
                  <p class="mt-1 text-sm text-slate-400">Record income or expenses in a few taps.</p>
                </div>
              </div>

              <form @submit.prevent="handleSubmit" class="mt-6 grid gap-4">
                <label class="block">
                  <span class="mb-2 block text-sm font-medium text-slate-300">Description</span>
                  <input
                    v-model="newDesc"
                    type="text"
                    placeholder="Salary, groceries, rent..."
                    class="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-4 text-white outline-none transition placeholder:text-slate-500 focus:border-cyan-400 focus:bg-white/10 focus:ring-2 focus:ring-cyan-400/30"
                  />
                </label>

                <div class="grid gap-4 sm:grid-cols-2">
                  <label class="block">
                    <span class="mb-2 block text-sm font-medium text-slate-300">Amount</span>
                    <input
                      v-model.number="newAmount"
                      type="number"
                      min="0"
                      step="0.01"
                      placeholder="0.00"
                      class="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-4 text-white outline-none transition placeholder:text-slate-500 focus:border-cyan-400 focus:bg-white/10 focus:ring-2 focus:ring-cyan-400/30"
                    />
                  </label>

                  <label class="block">
                    <span class="mb-2 block text-sm font-medium text-slate-300">Type</span>
                    <select
                      v-model="newType"
                      class="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-4 text-white outline-none transition focus:border-cyan-400 focus:bg-white/10 focus:ring-2 focus:ring-cyan-400/30"
                    >
                      <option value="income" class="bg-slate-900">Income</option>
                      <option value="expense" class="bg-slate-900">Expense</option>
                    </select>
                  </label>
                </div>

                <button
                  type="submit"
                  class="inline-flex items-center justify-center rounded-2xl bg-gradient-to-r from-cyan-500 to-emerald-500 px-5 py-4 text-sm font-semibold text-slate-950 transition hover:brightness-110 focus:outline-none focus:ring-2 focus:ring-cyan-400/50"
                >
                  Add Transaction
                </button>
              </form>
            </section>

            <section class="rounded-[2rem] border border-white/10 bg-slate-900/80 p-6 shadow-2xl shadow-slate-950/30 backdrop-blur-xl sm:p-8">
              <div class="flex items-start justify-between gap-4">
                <div>
                  <h2 class="text-xl font-semibold text-white">Category Summary</h2>
                  <p class="mt-1 text-sm text-slate-400">Grouped totals for a quick snapshot.</p>
                </div>
              </div>

              <div class="mt-6 grid gap-4">
                <div
                  v-for="group in categorySummary"
                  :key="group.key"
                  class="rounded-2xl border bg-white/5 p-5"
                  :class="group.key === 'income' ? 'border-emerald-400/20' : 'border-rose-400/20'"
                >
                  <div class="flex items-center justify-between gap-3">
                    <div>
                      <p class="text-sm font-medium uppercase tracking-[0.2em]" :class="group.key === 'income' ? 'text-emerald-200' : 'text-rose-200'">
                        {{ group.label }}
                      </p>
                      <p class="mt-2 text-2xl font-semibold text-white">${{ group.total.toFixed(2) }}</p>
                    </div>
                    <div
                      class="rounded-2xl px-4 py-3 text-right"
                      :class="group.key === 'income' ? 'bg-emerald-400/10 text-emerald-100' : 'bg-rose-400/10 text-rose-100'"
                    >
                      <p class="text-xs uppercase tracking-[0.2em] opacity-70">Transactions</p>
                      <p class="mt-1 text-lg font-semibold">{{ group.count }}</p>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          </div>
        </div>

        <aside class="space-y-8">
          <section class="rounded-[2rem] border border-white/10 bg-slate-900/80 p-6 shadow-2xl shadow-slate-950/30 backdrop-blur-xl sm:p-8">
            <div class="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <h2 class="text-xl font-semibold text-white">Transaction History</h2>
                <p class="mt-1 text-sm text-slate-400">
                  {{ filteredTransactions.length }} record{{ filteredTransactions.length === 1 ? '' : 's' }} visible
                </p>
              </div>

              <div class="flex flex-wrap gap-2">
                <button
                  @click="filterType = 'all'"
                  class="rounded-full px-4 py-2 text-sm font-medium transition"
                  :class="filterType === 'all' ? 'bg-white text-slate-950' : 'bg-white/5 text-slate-300 hover:bg-white/10'"
                >
                  All
                </button>
                <button
                  @click="filterType = 'income'"
                  class="rounded-full px-4 py-2 text-sm font-medium transition"
                  :class="filterType === 'income' ? 'bg-emerald-400 text-slate-950' : 'bg-white/5 text-slate-300 hover:bg-white/10'"
                >
                  Income
                </button>
                <button
                  @click="filterType = 'expense'"
                  class="rounded-full px-4 py-2 text-sm font-medium transition"
                  :class="filterType === 'expense' ? 'bg-rose-400 text-slate-950' : 'bg-white/5 text-slate-300 hover:bg-white/10'"
                >
                  Expense
                </button>
                <button
                  @click="clearAll"
                  class="rounded-full bg-rose-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-rose-400"
                >
                  Clear All
                </button>
              </div>
            </div>

            <div class="mt-6">
              <ul class="space-y-3">
                <li
                  v-for="t in filteredTransactions"
                  :key="t.id"
                  class="group flex items-center justify-between gap-4 rounded-2xl border bg-white/5 px-4 py-4 transition hover:-translate-y-0.5 hover:bg-white/8"
                  :class="t.type === 'income' ? 'border-emerald-400/20' : 'border-rose-400/20'"
                >
                  <div class="flex min-w-0 items-start gap-3">
                    <div
                      class="mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl text-sm font-semibold"
                      :class="t.type === 'income' ? 'bg-emerald-400/15 text-emerald-200' : 'bg-rose-400/15 text-rose-200'"
                    >
                      {{ t.type === 'income' ? '+' : '-' }}
                    </div>
                    <div class="min-w-0">
                      <p class="truncate font-medium text-white">{{ t.desc }}</p>
                      <p class="mt-1 text-xs uppercase tracking-[0.2em] text-slate-500">{{ t.date }}</p>
                    </div>
                  </div>

                  <div class="flex items-center gap-3">
                    <p
                      class="text-lg font-semibold tabular-nums"
                      :class="t.type === 'income' ? 'text-emerald-300' : 'text-rose-300'"
                    >
                      {{ t.type === 'income' ? '+' : '-' }}${{ t.amount.toFixed(2) }}
                    </p>
                    <button
                      @click="deleteTransaction(t.id)"
                      class="rounded-full border border-white/10 bg-white/5 px-3 py-2 text-sm text-slate-300 opacity-80 transition hover:border-rose-400/40 hover:bg-rose-500/20 hover:text-rose-200 group-hover:opacity-100"
                      title="Delete transaction"
                    >
                      Delete
                    </button>
                  </div>
                </li>

                <li
                  v-if="filteredTransactions.length === 0"
                  class="rounded-2xl border border-dashed border-white/10 bg-white/5 px-6 py-10 text-center text-sm text-slate-400"
                >
                  No records found.
                </li>
              </ul>
            </div>
          </section>

          <section
            v-if="notificationLog.length > 0"
            class="rounded-[2rem] border border-amber-400/20 bg-amber-400/10 p-6 shadow-2xl shadow-amber-950/10 backdrop-blur-xl sm:p-8"
          >
            <div class="flex items-start justify-between gap-4">
              <div>
                <h2 class="text-xl font-semibold text-amber-50">System Alerts</h2>
                <p class="mt-1 text-sm text-amber-100/80">Budget warnings are recorded here as they happen.</p>
              </div>
              <span class="rounded-full bg-amber-400/15 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-amber-100">
                {{ notificationLog.length }}
              </span>
            </div>

            <ul class="mt-5 space-y-3">
              <li
                v-for="(log, idx) in notificationLog"
                :key="idx"
                class="rounded-2xl border border-amber-200/10 bg-slate-950/30 px-4 py-3 text-sm text-amber-50"
              >
                {{ log }}
              </li>
            </ul>
          </section>
        </aside>
      </section>
    </div>
  </div>
</template>
