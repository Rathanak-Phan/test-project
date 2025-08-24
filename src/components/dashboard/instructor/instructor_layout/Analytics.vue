<template>
  <div class="min-h-screen bg-gray-50 dark:bg-gray-900">
    <!-- Header Section -->
    <div class="bg-white dark:bg-gray-800 shadow-sm border-b dark:border-gray-700">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex justify-between items-center py-6">
          <div>
            <h1 class="text-3xl font-bold text-gray-900 dark:text-white">Analytics & Reports</h1>
            <p class="text-gray-600 dark:text-gray-300 mt-1">Track and analyze your course performance</p>
          </div>
          <div class="flex space-x-4">
            <button
              @click="exportData"
              class="bg-green-600 dark:bg-green-700 text-white px-4 py-2 rounded-lg font-medium hover:bg-green-700 dark:hover:bg-green-800 transition-colors flex items-center"
            >
              <svg
                class="w-5 h-5 mr-2"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                ></path>
              </svg>
              Export
            </button>
            <select
              v-model="timeRange"
              class="border border-gray-300 dark:border-gray-600 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
            >
              <option value="7">Last 7 days</option>
              <option value="30">Last 30 days</option>
              <option value="90">Last 90 days</option>
              <option value="365">Last year</option>
              <option value="all">All time</option>
            </select>
          </div>
        </div>
      </div>
    </div>

    <!-- Navigation Tabs -->
    <div class="bg-white dark:bg-gray-800 border-b dark:border-gray-700">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <nav class="flex space-x-8">
          <button
            v-for="tab in tabs"
            :key="tab.id"
            @click="activeTab = tab.id"
            :class="[
              'py-4 px-1 border-b-2 font-medium text-sm transition-colors',
              activeTab === tab.id
                ? 'border-blue-500 text-blue-600 dark:text-blue-400 dark:border-blue-400'
                : 'border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300 hover:border-gray-300 dark:hover:border-gray-600',
            ]"
          >
            {{ tab.name }}
          </button>
        </nav>
      </div>
    </div>

    <!-- Content Area -->
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <!-- Overview Tab -->
      <div v-if="activeTab === 'overview'" class="space-y-8">
        <!-- Summary Cards -->
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div
            v-for="stat in summaryStats"
            :key="stat.id"
            class="bg-white dark:bg-gray-800 rounded-lg shadow p-6 border dark:border-gray-700"
          >
            <div class="flex items-center justify-between">
              <div>
                <p class="text-sm font-medium text-gray-500 dark:text-gray-400">{{ stat.label }}</p>
                <p class="text-3xl font-bold text-gray-900 dark:text-white mt-1">
                  {{ stat.value }}
                </p>
              </div>
              <div
                class="p-3 rounded-full"
                :class="stat.bgColor"
              >
                <component
                  :is="stat.icon"
                  class="w-6 h-6 text-white"
                />
              </div>
            </div>
            <div
              v-if="stat.change"
              class="mt-4 flex items-center text-sm"
              :class="stat.change > 0 ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'"
            >
              {{ stat.change > 0 ? '↑' : '↓' }} {{ Math.abs(stat.change) }}% from previous period
            </div>
          </div>
        </div>

        <!-- Enrollment Chart -->
        <div class="bg-white dark:bg-gray-800 rounded-lg shadow p-6 border dark:border-gray-700">
          <div class="flex justify-between items-center mb-6">
            <h2 class="text-lg font-bold text-gray-900 dark:text-white">Enrollment Trends</h2>
            <div class="flex space-x-2">
              <button
                v-for="type in ['students', 'courses']"
                :key="type"
                @click="chartType = type"
                :class="[
                  'px-3 py-1 text-sm rounded-lg',
                  chartType === type
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600',
                ]"
              >
                {{ type === 'students' ? 'Students' : 'Courses' }}
              </button>
            </div>
          </div>
          <div class="h-80">
            <!-- Chart would be rendered here with a library like Chart.js -->
            <div class="flex items-center justify-center h-full bg-gray-50 dark:bg-gray-700 rounded-lg">
              <p class="text-gray-500 dark:text-gray-400">Enrollment chart visualization</p>
            </div>
          </div>
        </div>

        <!-- Recent Activity -->
        <div class="bg-white dark:bg-gray-800 rounded-lg shadow overflow-hidden border dark:border-gray-700">
          <div class="px-6 py-4 border-b dark:border-gray-700">
            <h2 class="text-lg font-bold text-gray-900 dark:text-white">Recent Activity</h2>
          </div>
          <ul class="divide-y divide-gray-200 dark:divide-gray-700">
            <li
              v-for="activity in recentActivities"
              :key="activity.id"
              class="px-6 py-4 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
            >
              <div class="flex items-center">
                <div
                  class="w-10 h-10 rounded-full flex items-center justify-center"
                  :class="activity.bgColor"
                >
                  <component
                    :is="activity.icon"
                    class="w-5 h-5 text-white"
                  />
                </div>
                <div class="ml-4">
                  <p class="text-sm font-medium text-gray-900 dark:text-white">
                    {{ activity.title }}
                  </p>
                  <p class="text-sm text-gray-500 dark:text-gray-400">
                    {{ activity.description }}
                  </p>
                </div>
                <div class="ml-auto text-sm text-gray-500 dark:text-gray-400">
                  {{ formatTimeAgo(activity.timestamp) }}
                </div>
              </div>
            </li>
          </ul>
          <div class="px-6 py-4 border-t dark:border-gray-700 text-center">
            <button
              class="text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 text-sm font-medium"
            >
              View all activity
            </button>
          </div>
        </div>
      </div>

      <!-- Courses Tab -->
      <div v-if="activeTab === 'courses'" class="space-y-6">
        <div class="flex justify-between items-center">
          <h2 class="text-2xl font-bold text-gray-900 dark:text-white">Course Analytics</h2>
          <select
            v-model="sortBy"
            class="border border-gray-300 dark:border-gray-600 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
          >
            <option value="enrollments">Sort by Enrollments</option>
            <option value="completion">Sort by Completion Rate</option>
            <option value="revenue">Sort by Revenue</option>
            <option value="rating">Sort by Rating</option>
          </select>
        </div>

        <!-- Courses Table -->
        <div class="bg-white dark:bg-gray-800 rounded-lg shadow overflow-hidden border dark:border-gray-700">
          <table class="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
            <thead class="bg-gray-50 dark:bg-gray-700">
              <tr>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  Course
                </th>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  Enrollments
                </th>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  Completion
                </th>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  Avg. Rating
                </th>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  Revenue
                </th>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody class="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
              <tr v-for="course in sortedCourses" :key="course.id">
                <td class="px-6 py-4">
                  <div class="flex items-center">
                    <div class="flex-shrink-0 h-10 w-10">
                      <div
                        class="h-full w-full rounded-lg flex items-center justify-center"
                        :style="{ backgroundColor: course.color }"
                      >
                        <span class="text-white font-bold">{{ course.title.charAt(0) }}</span>
                      </div>
                    </div>
                    <div class="ml-4">
                      <div class="text-sm font-medium text-gray-900 dark:text-white">
                        {{ course.title }}
                      </div>
                      <div class="text-sm text-gray-500 dark:text-gray-400">
                        {{ course.category }}
                      </div>
                    </div>
                  </div>
                </td>
                <td class="px-6 py-4 whitespace-nowrap">
                  <div class="text-sm text-gray-900 dark:text-white">{{ course.enrollments }}</div>
                  <div class="text-sm text-gray-500 dark:text-gray-400">
                    {{ Math.round((course.enrollments / totalEnrollments) * 100) }}% of total
                  </div>
                </td>
                <td class="px-6 py-4 whitespace-nowrap">
                  <div class="flex items-center">
                    <div class="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2.5 mr-2">
                      <div
                        class="bg-blue-600 h-2.5 rounded-full"
                        :style="{ width: `${course.completionRate}%` }"
                      ></div>
                    </div>
                    <span class="text-sm text-gray-900 dark:text-white">
                      {{ course.completionRate }}%
                    </span>
                  </div>
                </td>
                <td class="px-6 py-4 whitespace-nowrap">
                  <div class="flex items-center">
                    <svg
                      v-for="star in 5"
                      :key="star"
                      class="w-4 h-4"
                      :class="star <= Math.round(course.rating) ? 'text-yellow-400' : 'text-gray-300 dark:text-gray-500'"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"
                      />
                    </svg>
                    <span class="ml-1 text-sm text-gray-500 dark:text-gray-400">
                      ({{ course.reviews }})
                    </span>
                  </div>
                </td>
                <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">
                  ${{ course.revenue.toLocaleString() }}
                </td>
                <td class="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                  <button
                    class="text-blue-600 dark:text-blue-400 hover:text-blue-900 dark:hover:text-blue-300"
                    @click="viewCourseDetails(course.id)"
                  >
                    Details
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <!-- Students Tab -->
      <div v-if="activeTab === 'students'" class="space-y-6">
        <div class="flex justify-between items-center">
          <h2 class="text-2xl font-bold text-gray-900 dark:text-white">Student Analytics</h2>
          <div class="flex space-x-4">
            <input
              v-model="studentSearch"
              type="text"
              placeholder="Search students..."
              class="border border-gray-300 dark:border-gray-600 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
            />
            <select
              v-model="studentFilter"
              class="border border-gray-300 dark:border-gray-600 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
            >
              <option value="all">All Students</option>
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
              <option value="high">High Engagement</option>
            </select>
          </div>
        </div>

        <!-- Engagement Metrics -->
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div
            v-for="metric in engagementMetrics"
            :key="metric.id"
            class="bg-white dark:bg-gray-800 rounded-lg shadow p-6 border dark:border-gray-700"
          >
            <div class="flex items-center justify-between">
              <div>
                <p class="text-sm font-medium text-gray-500 dark:text-gray-400">{{ metric.label }}</p>
                <p class="text-2xl font-bold text-gray-900 dark:text-white mt-1">
                  {{ metric.value }}
                </p>
              </div>
              <div class="text-sm" :class="metric.change > 0 ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'">
                {{ metric.change > 0 ? '↑' : '↓' }} {{ Math.abs(metric.change) }}%
              </div>
            </div>
            <div class="mt-4 h-40">
              <!-- Mini chart would go here -->
              <div class="h-full bg-gray-50 dark:bg-gray-700 rounded-lg flex items-center justify-center">
                <p class="text-gray-500 dark:text-gray-400 text-sm">Engagement chart</p>
              </div>
            </div>
          </div>
        </div>

        <!-- Students Table -->
        <div class="bg-white dark:bg-gray-800 rounded-lg shadow overflow-hidden border dark:border-gray-700">
          <table class="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
            <thead class="bg-gray-50 dark:bg-gray-700">
              <tr>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  Student
                </th>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  Courses
                </th>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  Last Active
                </th>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  Completion Rate
                </th>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  Avg. Score
                </th>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody class="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
              <tr v-for="student in filteredStudents" :key="student.id">
                <td class="px-6 py-4 whitespace-nowrap">
                  <div class="flex items-center">
                    <div class="flex-shrink-0 h-10 w-10">
                      <img
                        class="h-10 w-10 rounded-full"
                        :src="student.avatar"
                        alt=""
                      />
                    </div>
                    <div class="ml-4">
                      <div class="text-sm font-medium text-gray-900 dark:text-white">
                        {{ student.name }}
                      </div>
                      <div class="text-sm text-gray-500 dark:text-gray-400">
                        {{ student.email }}
                      </div>
                    </div>
                  </div>
                </td>
                <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">
                  {{ student.courses.length }}
                </td>
                <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">
                  {{ formatDate(student.lastActive) }}
                </td>
                <td class="px-6 py-4 whitespace-nowrap">
                  <div class="flex items-center">
                    <div class="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2.5 mr-2">
                      <div
                        class="bg-green-600 h-2.5 rounded-full"
                        :style="{ width: `${student.completionRate}%` }"
                      ></div>
                    </div>
                    <span class="text-sm text-gray-900 dark:text-white">
                      {{ student.completionRate }}%
                    </span>
                  </div>
                </td>
                <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">
                  {{ student.avgScore }}%
                </td>
                <td class="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                  <button
                    class="text-blue-600 dark:text-blue-400 hover:text-blue-900 dark:hover:text-blue-300"
                    @click="viewStudentProfile(student.id)"
                  >
                    Profile
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
          <div class="px-6 py-4 border-t dark:border-gray-700 flex justify-between items-center">
            <div class="text-sm text-gray-500 dark:text-gray-400">
              Showing <span class="font-medium">1</span> to <span class="font-medium">10</span> of <span class="font-medium">{{ filteredStudents.length }}</span> students
            </div>
            <div class="flex space-x-2">
              <button
                class="px-3 py-1 border border-gray-300 dark:border-gray-600 rounded-lg text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700"
              >
                Previous
              </button>
              <button
                class="px-3 py-1 border border-gray-300 dark:border-gray-600 rounded-lg text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700"
              >
                Next
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Course Details Modal -->
    <div
      v-if="showCourseModal"
      class="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50"
    >
      <div
        class="relative top-20 mx-auto p-5 border w-full max-w-4xl shadow-lg rounded-md bg-white dark:bg-gray-800"
      >
        <div class="flex justify-between items-start">
          <div>
            <h3 class="text-lg font-medium text-gray-900 dark:text-white">
              {{ selectedCourse?.title }}
            </h3>
            <p class="text-sm text-gray-500 dark:text-gray-400 mt-1">
              Detailed analytics for this course
            </p>
          </div>
          <button
            @click="showCourseModal = false"
            class="text-gray-400 hover:text-gray-500 dark:hover:text-gray-300"
          >
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div class="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div class="bg-gray-50 dark:bg-gray-700 p-4 rounded-lg">
            <h4 class="font-medium text-gray-900 dark:text-white mb-3">Enrollment Trends</h4>
            <div class="h-48 flex items-center justify-center">
              <p class="text-gray-500 dark:text-gray-400">Enrollment chart</p>
            </div>
          </div>
          <div class="bg-gray-50 dark:bg-gray-700 p-4 rounded-lg">
            <h4 class="font-medium text-gray-900 dark:text-white mb-3">Completion Rate</h4>
            <div class="h-48 flex items-center justify-center">
              <p class="text-gray-500 dark:text-gray-400">Completion chart</p>
            </div>
          </div>
          <div class="bg-gray-50 dark:bg-gray-700 p-4 rounded-lg">
            <h4 class="font-medium text-gray-900 dark:text-white mb-3">Student Ratings</h4>
            <div class="h-48 flex items-center justify-center">
              <p class="text-gray-500 dark:text-gray-400">Ratings chart</p>
            </div>
          </div>
          <div class="bg-gray-50 dark:bg-gray-700 p-4 rounded-lg">
            <h4 class="font-medium text-gray-900 dark:text-white mb-3">Revenue</h4>
            <div class="h-48 flex items-center justify-center">
              <p class="text-gray-500 dark:text-gray-400">Revenue chart</p>
            </div>
          </div>
        </div>

        <div class="mt-6 flex justify-end">
          <button
            @click="showCourseModal = false"
            class="px-4 py-2 bg-blue-600 dark:bg-blue-700 text-white rounded-lg hover:bg-blue-700 dark:hover:bg-blue-800 transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, reactive } from "vue";
import {
  ChartBarIcon,
  UsersIcon,
  CurrencyDollarIcon,
  ClockIcon,
  AcademicCapIcon,
  BookOpenIcon,
  CheckCircleIcon,
} from "@heroicons/vue/24/outline";

// Reactive data
const activeTab = ref("overview");
const timeRange = ref("30");
const sortBy = ref("enrollments");
const studentSearch = ref("");
const studentFilter = ref("all");
const chartType = ref("students");
const showCourseModal = ref(false);
const selectedCourse = ref(null);

// Tabs configuration
const tabs = [
  { id: "overview", name: "Overview" },
  { id: "courses", name: "Courses" },
  { id: "students", name: "Students" },
];

// Sample data
const summaryStats = ref([
  {
    id: 1,
    label: "Total Students",
    value: "1,248",
    change: 12,
    icon: UsersIcon,
    bgColor: "bg-blue-500",
  },
  {
    id: 2,
    label: "Active Courses",
    value: "24",
    change: 4,
    icon: AcademicCapIcon,
    bgColor: "bg-green-500",
  },
  {
    id: 3,
    label: "Total Revenue",
    value: "$28,450",
    change: 8,
    icon: CurrencyDollarIcon,
    bgColor: "bg-purple-500",
  },
  {
    id: 4,
    label: "Avg. Completion",
    value: "68%",
    change: -2,
    icon: CheckCircleIcon,
    bgColor: "bg-yellow-500",
  },
]);

const recentActivities = ref([
  {
    id: 1,
    title: "New enrollment",
    description: "John Doe enrolled in Advanced React Concepts",
    timestamp: new Date(Date.now() - 3600000),
    icon: UsersIcon,
    bgColor: "bg-blue-500",
  },
  {
    id: 2,
    title: "Course completed",
    description: "Sarah Smith completed Introduction to Web Development",
    timestamp: new Date(Date.now() - 7200000),
    icon: CheckCircleIcon,
    bgColor: "bg-green-500",
  },
  {
    id: 3,
    title: "New course published",
    description: "You published Data Science with Python",
    timestamp: new Date(Date.now() - 86400000),
    icon: BookOpenIcon,
    bgColor: "bg-purple-500",
  },
  {
    id: 4,
    title: "Payment received",
    description: "Payment of $149 from Jane Williams",
    timestamp: new Date(Date.now() - 172800000),
    icon: CurrencyDollarIcon,
    bgColor: "bg-yellow-500",
  },
]);

const coursesData = ref([
  {
    id: 1,
    title: "Introduction to Web Development",
    category: "Programming",
    enrollments: 245,
    completionRate: 72,
    rating: 4.8,
    reviews: 184,
    revenue: 12250,
    color: "#3B82F6",
  },
  {
    id: 2,
    title: "Advanced React Concepts",
    category: "Programming",
    enrollments: 189,
    completionRate: 68,
    rating: 4.9,
    reviews: 142,
    revenue: 9450,
    color: "#8B5CF6",
  },
  {
    id: 3,
    title: "Digital Marketing Fundamentals",
    category: "Marketing",
    enrollments: 156,
    completionRate: 65,
    rating: 4.6,
    reviews: 98,
    revenue: 7800,
    color: "#10B981",
  },
  {
    id: 4,
    title: "Data Science with Python",
    category: "Data Science",
    enrollments: 98,
    completionRate: 58,
    rating: 4.7,
    reviews: 67,
    revenue: 4900,
    color: "#F59E0B",
  },
]);

const studentsData = ref([
  {
    id: 1,
    name: "John Doe",
    email: "john@example.com",
    avatar: "https://randomuser.me/api/portraits/men/1.jpg",
    courses: ["Introduction to Web Development", "Advanced React Concepts"],
    lastActive: new Date(Date.now() - 3600000),
    completionRate: 85,
    avgScore: 92,
    status: "active",
  },
  {
    id: 2,
    name: "Jane Smith",
    email: "jane@example.com",
    avatar: "https://randomuser.me/api/portraits/women/1.jpg",
    courses: ["Digital Marketing Fundamentals"],
    lastActive: new Date(Date.now() - 86400000),
    completionRate: 72,
    avgScore: 88,
    status: "active",
  },
  {
    id: 3,
    name: "Robert Johnson",
    email: "robert@example.com",
    avatar: "https://randomuser.me/api/portraits/men/2.jpg",
    courses: ["Data Science with Python"],
    lastActive: new Date(Date.now() - 259200000),
    completionRate: 65,
    avgScore: 84,
    status: "active",
  },
  {
    id: 4,
    name: "Emily Davis",
    email: "emily@example.com",
    avatar: "https://randomuser.me/api/portraits/women/2.jpg",
    courses: ["Introduction to Web Development"],
    lastActive: new Date(Date.now() - 604800000),
    completionRate: 45,
    avgScore: 76,
    status: "inactive",
  },
  {
    id: 5,
    name: "Michael Wilson",
    email: "michael@example.com",
    avatar: "https://randomuser.me/api/portraits/men/3.jpg",
    courses: ["Advanced React Concepts", "Data Science with Python"],
    lastActive: new Date(Date.now() - 3600000),
    completionRate: 92,
    avgScore: 95,
    status: "high",
  },
]);

const engagementMetrics = ref([
  {
    id: 1,
    label: "Avg. Time Spent",
    value: "2.4 hrs",
    change: 5,
  },
  {
    id: 2,
    label: "Weekly Activity",
    value: "68%",
    change: 12,
  },
  {
    id: 3,
    label: "Assignment Submissions",
    value: "83%",
    change: -2,
  },
]);

// Computed properties
const totalEnrollments = computed(() => {
  return coursesData.value.reduce((sum, course) => sum + course.enrollments, 0);
});

const sortedCourses = computed(() => {
  return [...coursesData.value].sort((a, b) => {
    if (sortBy.value === "enrollments") return b.enrollments - a.enrollments;
    if (sortBy.value === "completion") return b.completionRate - a.completionRate;
    if (sortBy.value === "revenue") return b.revenue - a.revenue;
    return b.rating - a.rating;
  });
});

const filteredStudents = computed(() => {
  let filtered = studentsData.value;

  if (studentSearch.value) {
    const searchTerm = studentSearch.value.toLowerCase();
    filtered = filtered.filter(
      (student) =>
        student.name.toLowerCase().includes(searchTerm) ||
        student.email.toLowerCase().includes(searchTerm)
    );
  }

  if (studentFilter.value === "active") {
    filtered = filtered.filter((student) => student.status === "active");
  } else if (studentFilter.value === "inactive") {
    filtered = filtered.filter((student) => student.status === "inactive");
  } else if (studentFilter.value === "high") {
    filtered = filtered.filter((student) => student.status === "high");
  }

  return filtered;
});

// Methods
const formatDate = (date: Date) => {
  const options: Intl.DateTimeFormatOptions = { 
    year: 'numeric', 
    month: 'short', 
    day: 'numeric' 
  };
  return date.toLocaleDateString(undefined, options);
};

const formatTimeAgo = (date: Date) => {
  const seconds = Math.floor((Date.now() - date.getTime()) / 1000);
  
  let interval = Math.floor(seconds / 31536000);
  if (interval >= 1) return `${interval} year${interval === 1 ? '' : 's'} ago`;
  
  interval = Math.floor(seconds / 2592000);
  if (interval >= 1) return `${interval} month${interval === 1 ? '' : 's'} ago`;
  
  interval = Math.floor(seconds / 86400);
  if (interval >= 1) return `${interval} day${interval === 1 ? '' : 's'} ago`;
  
  interval = Math.floor(seconds / 3600);
  if (interval >= 1) return `${interval} hour${interval === 1 ? '' : 's'} ago`;
  
  interval = Math.floor(seconds / 60);
  if (interval >= 1) return `${interval} minute${interval === 1 ? '' : 's'} ago`;
  
  return `${Math.floor(seconds)} second${seconds === 1 ? '' : 's'} ago`;
};

const viewCourseDetails = (courseId: number) => {
  selectedCourse.value = coursesData.value.find(c => c.id === courseId);
  showCourseModal.value = true;
};

const viewStudentProfile = (studentId: number) => {
  // Would navigate to student profile page
  console.log("View student profile:", studentId);
};

const exportData = () => {
  // Would implement export functionality
  console.log("Export data");
};
</script>