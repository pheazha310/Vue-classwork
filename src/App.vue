<script setup lang="ts">
import Header from './components/Header.vue'
import Footer from './components/Footer.vue'
import StatsSection from './components/StatsSection.vue'
import CourseInfo from './components/CourseInfo.vue'
import StudentProfile from './components/StudentProfile.vue'
import AssignmentList from './components/AssignmentList.vue'
import ActivityTimeline from './components/ActivityTimeline.vue'

// Mock data for statistics
const stats = [
  { title: 'Lessons Completed', value: 12, icon: '📚' },
  { title: 'Exercises Done', value: '8 / 10', icon: '✅' },
  { title: 'Current Score', value: '92%', icon: '📊' },
  { title: 'Attendance Rate', value: '95%', icon: '📅' }
]

// Mock student profile data
const studentProfile = {
  avatar: 'https://placeholder.co/150',
  fullName: 'Alex Morgan',
  email: 'alex.m@edu.com',
  batch: '2026-A',
  track: 'Frontend Development'
}

// Mock course info data
const courseInfo = {
  courseName: 'Frontend Frameworks (Vue 3)',
  instructor: 'Prof. Evans',
  progress: 60
}

// Mock assignments data
const assignments = [
  {
    title: 'Composition API Quiz',
    dueDate: 'June 15',
    status: 'pending'
  },
  {
    title: 'Props Lab Exercise',
    dueDate: 'June 18',
    status: 'pending'
  }
]

// Mock activities data
const activities = [
  {
    activityName: 'Submitted Exercise',
    date: '2 mins ago',
    type: 'submit'
  },
  {
    activityName: 'Quiz Completed',
    date: '1 hour ago',
    type: 'quiz'
  }
]
</script>

<template>
  <div class="min-h-screen bg-gray-50">
    <Header />

    <main class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <!-- Statistics Section -->
      <section class="mb-8">
        <h2 class="text-2xl font-bold text-gray-900 mb-4">Dashboard Overview</h2>
        <StatsSection :stats="stats" />
      </section>

      <!-- Main Content Grid -->
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
        <!-- Left Column: Student Profile & Course Info -->
        <div class="space-y-6">
          <StudentProfile v-bind="studentProfile" />
          <CourseInfo v-bind="courseInfo" />
        </div>

        <!-- Middle Column: Assignments -->
        <div>
          <h3 class="text-xl font-semibold text-gray-900 mb-4">Upcoming Assignments</h3>
          <AssignmentList :assignments="assignments" />
        </div>

        <!-- Right Column: Recent Activities -->
        <div>
          <h3 class="text-xl font-semibold text-gray-900 mb-4">Recent Activities</h3>
          <ActivityTimeline :activities="activities" />
        </div>
      </div>
    </main>

    <Footer />
  </div>
</template>

<style scoped></style>
