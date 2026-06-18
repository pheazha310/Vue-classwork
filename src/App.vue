<template>
  <div class="page">
    <section class="hero">
      <p class="eyebrow">Vue.js Practice Exercise</p>
      <h1>Student Directory</h1>
      <p class="lead">
        This project demonstrates component communication with props, emit, and slots.
      </p>

      <div class="toolbar">
        <label class="search">
          <span>Search Student</span>
          <input
            v-model="searchQuery"
            type="text"
            placeholder="Search by name or major"
          />
        </label>

        <div class="stats" aria-label="student counts">
          <div class="stat">
            <strong>{{ filteredStudents.length }}</strong>
            <span>Shown</span>
          </div>
          <div class="stat">
            <strong>{{ students.length }}</strong>
            <span>Total Students</span>
          </div>
          <div class="stat">
            <strong>{{ favoriteIds.length }}</strong>
            <span>Favorites</span>
          </div>
        </div>
      </div>
    </section>

    <StudentList
      :students="filteredStudents"
      :favorite-ids="favoriteIds"
      @view-detail="selectedStudent = $event"
      @toggle-favorite="toggleFavorite"
      @delete-student="deleteStudent"
    />

    <StudentDetail
      v-if="selectedStudent"
      :student="selectedStudent"
      @close="selectedStudent = null"
    />
  </div>
</template>

<script setup>
import { computed, ref } from 'vue'
import StudentDetail from './components/StudentDetail.vue'
import StudentList from './components/StudentList.vue'

const students = ref([
  {
    id: 1,
    name: 'Dara',
    age: 20,
    major: 'Web Development',
    image: 'https://i.pravatar.cc/150?img=1',
  },
  {
    id: 2,
    name: 'Sokha',
    age: 21,
    major: 'Networking',
    image: 'https://i.pravatar.cc/150?img=2',
  },
  {
    id: 3,
    name: 'Vanna',
    age: 19,
    major: 'Graphic Design',
    image: 'https://i.pravatar.cc/150?img=3',
  },
  {
    id: 4,
    name: 'Nita',
    age: 22,
    major: 'Software Engineering',
    image: 'https://i.pravatar.cc/150?img=4',
  },
])

const searchQuery = ref('')
const selectedStudent = ref(null)
const favoriteIds = ref([2])

const filteredStudents = computed(() => {
  const query = searchQuery.value.trim().toLowerCase()

  if (!query) {
    return students.value
  }

  return students.value.filter((student) => {
    return (
      student.name.toLowerCase().includes(query) ||
      student.major.toLowerCase().includes(query)
    )
  })
})

function toggleFavorite(studentId) {
  if (favoriteIds.value.includes(studentId)) {
    favoriteIds.value = favoriteIds.value.filter((id) => id !== studentId)
    return
  }

  favoriteIds.value = [...favoriteIds.value, studentId]
}

function deleteStudent(studentId) {
  const student = students.value.find((item) => item.id === studentId)
  if (!student) {
    return
  }

  if (!confirm(`Delete ${student.name}?`)) {
    return
  }

  students.value = students.value.filter((item) => item.id !== studentId)
  favoriteIds.value = favoriteIds.value.filter((id) => id !== studentId)

  if (selectedStudent.value?.id === studentId) {
    selectedStudent.value = null
  }
}
</script>

<style>
*, *::before, *::after {
  box-sizing: border-box;
}

body {
  margin: 0;
  min-height: 100vh;
  font-family:
    Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI',
    sans-serif;
  color: #132238;
  background:
    radial-gradient(circle at top left, rgba(100, 117, 255, 0.18), transparent 30%),
    radial-gradient(circle at top right, rgba(0, 168, 132, 0.14), transparent 26%),
    linear-gradient(180deg, #f7f9ff 0%, #edf3f8 100%);
}

#app {
  min-height: 100vh;
}

.page {
  width: min(1120px, calc(100% - 32px));
  margin: 0 auto;
  padding: 56px 0 72px;
}

.hero {
  display: grid;
  gap: 12px;
  margin-bottom: 28px;
}

.eyebrow {
  margin: 0;
  font-size: 0.78rem;
  font-weight: 800;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: #4d63ff;
}

.hero h1 {
  margin: 0;
  font-size: clamp(2.2rem, 5vw, 3.4rem);
  line-height: 1.02;
  letter-spacing: -0.05em;
}

.lead {
  margin: 0;
  max-width: 62ch;
  color: #546375;
  line-height: 1.6;
}

.toolbar {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  gap: 16px;
  align-items: end;
  margin-top: 12px;
}

.search {
  display: grid;
  gap: 8px;
  max-width: 460px;
}

.search span {
  font-size: 0.82rem;
  font-weight: 700;
  color: #334155;
}

.search input {
  width: 100%;
  border: 1px solid rgba(19, 34, 56, 0.12);
  border-radius: 14px;
  padding: 14px 16px;
  font: inherit;
  background: rgba(255, 255, 255, 0.85);
  color: #132238;
  box-shadow: 0 12px 34px rgba(19, 34, 56, 0.06);
  outline: none;
  transition:
    border-color 0.15s ease,
    box-shadow 0.15s ease;
}

.search input:focus {
  border-color: rgba(77, 99, 255, 0.5);
  box-shadow: 0 0 0 4px rgba(77, 99, 255, 0.12);
}

.stats {
  display: grid;
  grid-template-columns: repeat(3, minmax(90px, 1fr));
  gap: 12px;
}

.stat {
  min-width: 108px;
  padding: 14px 16px;
  border-radius: 16px;
  background: rgba(255, 255, 255, 0.76);
  box-shadow: 0 12px 34px rgba(19, 34, 56, 0.06);
  backdrop-filter: blur(10px);
}

.stat strong {
  display: block;
  margin-bottom: 4px;
  font-size: 1.35rem;
}

.stat span {
  font-size: 0.78rem;
  color: #64748b;
  letter-spacing: 0.02em;
}

@media (max-width: 760px) {
  .toolbar {
    grid-template-columns: 1fr;
  }

  .stats {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}

@media (max-width: 520px) {
  .page {
    width: min(100% - 20px, 1120px);
    padding-top: 32px;
  }

  .stats {
    grid-template-columns: 1fr;
  }
}
</style>
