<template>
  <div class="min-h-screen bg-gray-50 dark:bg-gray-900">
    <!-- Header Section -->
    <div class="bg-white dark:bg-gray-800 shadow-sm border-b dark:border-gray-700">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex justify-between items-center py-6">
          <div>
            <h1 class="text-3xl font-bold text-gray-900 dark:text-white">Students</h1>
            <p class="text-gray-600 dark:text-gray-300 mt-1">Manage and interact with your students</p>
          </div>
          <button
            @click="showInviteModal = true"
            class="bg-blue-600 dark:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 dark:hover:bg-blue-800 transition-colors flex items-center"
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
                d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z"
              ></path>
            </svg>
            Invite Students
          </button>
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
      <!-- Enrolled Students Tab -->
      <div v-if="activeTab === 'students'" class="space-y-6">
        <div class="flex justify-between items-center">
          <h2 class="text-2xl font-bold text-gray-900 dark:text-white">
            Enrolled Students ({{ filteredStudents.length }})
          </h2>
          <div class="flex space-x-4">
            <select
              v-model="filterStatus"
              class="border border-gray-300 dark:border-gray-600 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
            >
              <option value="">All Statuses</option>
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
              <option value="completed">Completed</option>
            </select>
            <select
              v-model="filterCourse"
              class="border border-gray-300 dark:border-gray-600 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
            >
              <option value="">All Courses</option>
              <option
                v-for="course in courses"
                :key="course.id"
                :value="course.title"
              >
                {{ course.title }}
              </option>
            </select>
            <input
              v-model="searchTerm"
              type="text"
              placeholder="Search students..."
              class="border border-gray-300 dark:border-gray-600 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
            />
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
                  Enrolled Courses
                </th>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  Last Active
                </th>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  Progress
                </th>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  Status
                </th>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody class="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
              <tr v-for="student in paginatedStudents" :key="student.id" class="hover:bg-gray-50 dark:hover:bg-gray-700">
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
                <td class="px-6 py-4 whitespace-nowrap">
                  <div class="text-sm text-gray-900 dark:text-white">
                    {{ student.enrolledCourses.length }} courses
                  </div>
                  <div class="text-sm text-gray-500 dark:text-gray-400">
                    {{ student.enrolledCourses.slice(0, 2).map(c => c.title).join(', ') }}
                    <span v-if="student.enrolledCourses.length > 2">...</span>
                  </div>
                </td>
                <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">
                  {{ formatTimeAgo(student.lastActive) }}
                </td>
                <td class="px-6 py-4 whitespace-nowrap">
                  <div class="flex items-center">
                    <div class="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2.5 mr-2">
                      <div
                        class="bg-blue-600 h-2.5 rounded-full"
                        :style="{ width: `${student.averageProgress}%` }"
                      ></div>
                    </div>
                    <span class="text-sm text-gray-900 dark:text-white">
                      {{ student.averageProgress }}%
                    </span>
                  </div>
                </td>
                <td class="px-6 py-4 whitespace-nowrap">
                  <span
                    class="capitalize px-2 py-1 rounded-full text-xs"
                    :class="{
                      'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200':
                        student.status === 'active',
                      'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200': student.status === 'inactive',
                      'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200': student.status === 'completed',
                    }"
                  >
                    {{ student.status }}
                  </span>
                </td>
                <td class="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                  <button
                    class="text-blue-600 dark:text-blue-400 hover:text-blue-900 dark:hover:text-blue-300 mr-4"
                    @click="viewStudentProfile(student.id)"
                  >
                    Profile
                  </button>
                  <button
                    class="text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-300"
                    @click="openMessageModal(student)"
                  >
                    Message
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
          <div class="px-6 py-4 border-t dark:border-gray-700 flex justify-between items-center">
            <div class="text-sm text-gray-500 dark:text-gray-400">
              Showing <span class="font-medium">{{ (currentPage - 1) * itemsPerPage + 1 }}</span> to 
              <span class="font-medium">{{ Math.min(currentPage * itemsPerPage, filteredStudents.length) }}</span> of 
              <span class="font-medium">{{ filteredStudents.length }}</span> students
            </div>
            <div class="flex space-x-2">
              <button
                @click="currentPage = Math.max(1, currentPage - 1)"
                :disabled="currentPage === 1"
                :class="[
                  'px-3 py-1 border rounded-lg text-sm font-medium',
                  currentPage === 1
                    ? 'border-gray-200 dark:border-gray-600 text-gray-400 dark:text-gray-500 cursor-not-allowed'
                    : 'border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700',
                ]"
              >
                Previous
              </button>
              <button
                @click="currentPage = Math.min(totalPages, currentPage + 1)"
                :disabled="currentPage === totalPages"
                :class="[
                  'px-3 py-1 border rounded-lg text-sm font-medium',
                  currentPage === totalPages
                    ? 'border-gray-200 dark:border-gray-600 text-gray-400 dark:text-gray-500 cursor-not-allowed'
                    : 'border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700',
                ]"
              >
                Next
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- Student Messages Tab -->
      <div v-if="activeTab === 'messages'" class="space-y-6">
        <div class="flex justify-between items-center">
          <h2 class="text-2xl font-bold text-gray-900 dark:text-white">Student Messages</h2>
          <div class="flex space-x-4">
            <select
              v-model="messageFilter"
              class="border border-gray-300 dark:border-gray-600 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
            >
              <option value="all">All Messages</option>
              <option value="unread">Unread</option>
              <option value="read">Read</option>
              <option value="archived">Archived</option>
            </select>
            <input
              v-model="messageSearch"
              type="text"
              placeholder="Search messages..."
              class="border border-gray-300 dark:border-gray-600 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
            />
          </div>
        </div>

        <!-- Messages List -->
        <div class="bg-white dark:bg-gray-800 rounded-lg shadow overflow-hidden border dark:border-gray-700">
          <div class="divide-y divide-gray-200 dark:divide-gray-700">
            <div
              v-for="message in filteredMessages"
              :key="message.id"
              class="p-4 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors cursor-pointer"
              :class="{
                'bg-blue-50 dark:bg-blue-900/20': message.status === 'unread',
                'bg-gray-50 dark:bg-gray-700/50': message.status === 'archived',
              }"
              @click="openMessageDetail(message)"
            >
              <div class="flex items-start">
                <div class="flex-shrink-0">
                  <img
                    class="h-10 w-10 rounded-full"
                    :src="message.student.avatar"
                    alt=""
                  />
                </div>
                <div class="ml-4 flex-1 min-w-0">
                  <div class="flex justify-between">
                    <p class="text-sm font-medium text-gray-900 dark:text-white truncate">
                      {{ message.student.name }}
                    </p>
                    <p class="text-sm text-gray-500 dark:text-gray-400 ml-2">
                      {{ formatTimeAgo(message.timestamp) }}
                    </p>
                  </div>
                  <p class="text-sm text-gray-500 dark:text-gray-400 truncate">
                    {{ message.course ? `Re: ${message.course.title}` : 'General Inquiry' }}
                  </p>
                  <p class="mt-1 text-sm text-gray-700 dark:text-gray-300">
                    {{ message.content.substring(0, 120) }}{{ message.content.length > 120 ? '...' : '' }}
                  </p>
                </div>
                <div class="ml-4 flex-shrink-0">
                  <button
                    @click.stop="toggleMessageStatus(message.id)"
                    class="p-1 rounded-full hover:bg-gray-200 dark:hover:bg-gray-600"
                  >
                    <svg
                      v-if="message.status === 'unread'"
                      class="w-5 h-5 text-gray-400 dark:text-gray-500"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        stroke-width="2"
                        d="M5 12h14"
                      ></path>
                    </svg>
                    <svg
                      v-else-if="message.status === 'read'"
                      class="w-5 h-5 text-gray-400 dark:text-gray-500"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        stroke-width="2"
                        d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1"
                      ></path>
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          </div>
          <div class="px-6 py-4 border-t dark:border-gray-700 text-center">
            <button
              class="text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 text-sm font-medium"
            >
              Load more messages
            </button>
          </div>
        </div>
      </div>

      <!-- Student Progress Tab -->
      <div v-if="activeTab === 'progress'" class="space-y-6">
        <div class="flex justify-between items-center">
          <h2 class="text-2xl font-bold text-gray-900 dark:text-white">Student Progress</h2>
          <div class="flex space-x-4">
            <select
              v-model="progressCourseFilter"
              class="border border-gray-300 dark:border-gray-600 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
            >
              <option value="">All Courses</option>
              <option
                v-for="course in courses"
                :key="course.id"
                :value="course.title"
              >
                {{ course.title }}
              </option>
            </select>
            <select
              v-model="progressTimeFilter"
              class="border border-gray-300 dark:border-gray-600 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
            >
              <option value="7">Last 7 days</option>
              <option value="30">Last 30 days</option>
              <option value="90">Last 90 days</option>
              <option value="all">All time</option>
            </select>
          </div>
        </div>

        <!-- Progress Overview Cards -->
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div class="bg-white dark:bg-gray-800 rounded-lg shadow p-6 border dark:border-gray-700">
            <div class="flex items-center justify-between">
              <div>
                <p class="text-sm font-medium text-gray-500 dark:text-gray-400">Active Students</p>
                <p class="text-3xl font-bold text-gray-900 dark:text-white mt-1">
                  {{ activeStudentsCount }}
                </p>
              </div>
              <div class="p-3 rounded-full bg-blue-100 dark:bg-blue-900/30">
                <svg
                  class="w-6 h-6 text-blue-600 dark:text-blue-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                  ></path>
                </svg>
              </div>
            </div>
            <div class="mt-4">
              <div class="h-40">
                <!-- Mini chart would go here -->
                <div class="h-full bg-gray-50 dark:bg-gray-700 rounded-lg flex items-center justify-center">
                  <p class="text-gray-500 dark:text-gray-400 text-sm">Active students chart</p>
                </div>
              </div>
            </div>
          </div>

          <div class="bg-white dark:bg-gray-800 rounded-lg shadow p-6 border dark:border-gray-700">
            <div class="flex items-center justify-between">
              <div>
                <p class="text-sm font-medium text-gray-500 dark:text-gray-400">Avg. Completion</p>
                <p class="text-3xl font-bold text-gray-900 dark:text-white mt-1">
                  {{ averageCompletion }}%
                </p>
              </div>
              <div class="p-3 rounded-full bg-green-100 dark:bg-green-900/30">
                <svg
                  class="w-6 h-6 text-green-600 dark:text-green-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                  ></path>
                </svg>
              </div>
            </div>
            <div class="mt-4">
              <div class="h-40">
                <!-- Mini chart would go here -->
                <div class="h-full bg-gray-50 dark:bg-gray-700 rounded-lg flex items-center justify-center">
                  <p class="text-gray-500 dark:text-gray-400 text-sm">Completion rate chart</p>
                </div>
              </div>
            </div>
          </div>

          <div class="bg-white dark:bg-gray-800 rounded-lg shadow p-6 border dark:border-gray-700">
            <div class="flex items-center justify-between">
              <div>
                <p class="text-sm font-medium text-gray-500 dark:text-gray-400">Avg. Time Spent</p>
                <p class="text-3xl font-bold text-gray-900 dark:text-white mt-1">
                  {{ averageTimeSpent }}h
                </p>
              </div>
              <div class="p-3 rounded-full bg-purple-100 dark:bg-purple-900/30">
                <svg
                  class="w-6 h-6 text-purple-600 dark:text-purple-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                  ></path>
                </svg>
              </div>
            </div>
            <div class="mt-4">
              <div class="h-40">
                <!-- Mini chart would go here -->
                <div class="h-full bg-gray-50 dark:bg-gray-700 rounded-lg flex items-center justify-center">
                  <p class="text-gray-500 dark:text-gray-400 text-sm">Time spent chart</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Course Progress Breakdown -->
        <div class="bg-white dark:bg-gray-800 rounded-lg shadow overflow-hidden border dark:border-gray-700">
          <div class="px-6 py-4 border-b dark:border-gray-700">
            <h3 class="text-lg font-medium text-gray-900 dark:text-white">Course Progress Breakdown</h3>
          </div>
          <div class="p-6">
            <div class="space-y-6">
              <div v-for="course in coursesWithProgress" :key="course.id" class="space-y-2">
                <div class="flex justify-between items-center">
                  <h4 class="font-medium text-gray-900 dark:text-white">{{ course.title }}</h4>
                  <span class="text-sm text-gray-500 dark:text-gray-400">
                    {{ course.enrolledStudents }} students
                  </span>
                </div>
                <div class="flex items-center">
                  <div class="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2.5 mr-2">
                    <div
                      class="bg-blue-600 h-2.5 rounded-full"
                      :style="{ width: `${course.averageProgress}%` }"
                    ></div>
                  </div>
                  <span class="text-sm text-gray-900 dark:text-white">
                    {{ course.averageProgress }}%
                  </span>
                </div>
                <div class="grid grid-cols-3 gap-4 text-xs text-gray-500 dark:text-gray-400">
                  <div>Started: {{ course.startedCount }}</div>
                  <div>In Progress: {{ course.inProgressCount }}</div>
                  <div>Completed: {{ course.completedCount }}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Invite Students Modal -->
    <div
      v-if="showInviteModal"
      class="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50"
    >
      <div
        class="relative top-20 mx-auto p-5 border w-96 shadow-lg rounded-md bg-white dark:bg-gray-800"
      >
        <div class="mt-3">
          <h3 class="text-lg font-medium text-gray-900 dark:text-white mb-4">
            Invite Students
          </h3>
          <form @submit.prevent="sendInvites" class="space-y-4">
            <div>
              <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1"
                >Email Addresses</label
              >
              <textarea
                v-model="inviteEmails"
                rows="3"
                class="w-full border border-gray-300 dark:border-gray-600 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
                placeholder="Enter email addresses, separated by commas"
                required
              ></textarea>
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1"
                >Course Enrollment</label
              >
              <select
                v-model="inviteCourse"
                class="w-full border border-gray-300 dark:border-gray-600 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
              >
                <option value="">Select a course (optional)</option>
                <option
                  v-for="course in courses"
                  :key="course.id"
                  :value="course.id"
                >
                  {{ course.title }}
                </option>
              </select>
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1"
                >Custom Message</label
              >
              <textarea
                v-model="inviteMessage"
                rows="2"
                class="w-full border border-gray-300 dark:border-gray-600 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
                placeholder="Optional personal message"
              ></textarea>
            </div>
            <div class="flex justify-end space-x-3 pt-4">
              <button
                type="button"
                @click="showInviteModal = false"
                class="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                class="px-4 py-2 bg-blue-600 dark:bg-blue-700 text-white rounded-lg hover:bg-blue-700 dark:hover:bg-blue-800 transition-colors"
              >
                Send Invites
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>

    <!-- Message Detail Modal -->
    <div
      v-if="showMessageModal"
      class="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50"
    >
      <div
        class="relative top-20 mx-auto p-5 border w-full max-w-2xl shadow-lg rounded-md bg-white dark:bg-gray-800"
      >
        <div class="flex justify-between items-start">
          <div>
            <h3 class="text-lg font-medium text-gray-900 dark:text-white">
              Message from {{ selectedMessage?.student.name }}
            </h3>
            <p class="text-sm text-gray-500 dark:text-gray-400 mt-1">
              {{ formatDate(selectedMessage?.timestamp) }}
            </p>
          </div>
          <button
            @click="showMessageModal = false"
            class="text-gray-400 hover:text-gray-500 dark:hover:text-gray-300"
          >
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div class="mt-6 space-y-4">
          <div v-if="selectedMessage?.course" class="flex items-center text-sm text-gray-500 dark:text-gray-400">
            <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
            </svg>
            Regarding: {{ selectedMessage.course.title }}
          </div>

          <div class="bg-gray-50 dark:bg-gray-700 rounded-lg p-4">
            <p class="text-gray-700 dark:text-gray-300 whitespace-pre-line">{{ selectedMessage?.content }}</p>
          </div>

          <div>
            <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Reply</label>
            <textarea
              v-model="replyContent"
              rows="3"
              class="w-full border border-gray-300 dark:border-gray-600 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
              placeholder="Type your reply here..."
            ></textarea>
          </div>
        </div>

        <div class="mt-6 flex justify-end space-x-3">
          <button
            @click="archiveMessage(selectedMessage?.id)"
            class="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
          >
            Archive
          </button>
          <button
            @click="sendReply"
            class="px-4 py-2 bg-blue-600 dark:bg-blue-700 text-white rounded-lg hover:bg-blue-700 dark:hover:bg-blue-800 transition-colors"
          >
            Send Reply
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from "vue";

// Tab navigation
const activeTab = ref("students");
const tabs = [
  { id: "students", name: "Enrolled Students" },
  { id: "messages", name: "Student Messages" },
  { id: "progress", name: "Student Progress" },
];

// Sample data
const students = ref([
  {
    id: 1,
    name: "John Doe",
    email: "john@example.com",
    avatar: "https://randomuser.me/api/portraits/men/1.jpg",
    enrolledCourses: [
      { id: 1, title: "Introduction to Web Development" },
      { id: 2, title: "Advanced React Concepts" },
    ],
    lastActive: new Date(Date.now() - 3600000),
    averageProgress: 78,
    status: "active",
  },
  {
    id: 2,
    name: "Jane Smith",
    email: "jane@example.com",
    avatar: "https://randomuser.me/api/portraits/women/1.jpg",
    enrolledCourses: [
      { id: 3, title: "Digital Marketing Fundamentals" },
    ],
    lastActive: new Date(Date.now() - 86400000),
    averageProgress: 45,
    status: "inactive",
  },
  {
    id: 3,
    name: "Robert Johnson",
    email: "robert@example.com",
    avatar: "https://randomuser.me/api/portraits/men/2.jpg",
    enrolledCourses: [
      { id: 1, title: "Introduction to Web Development" },
      { id: 4, title: "Data Science with Python" },
    ],
    lastActive: new Date(Date.now() - 259200000),
    averageProgress: 92,
    status: "completed",
  },
  {
    id: 4,
    name: "Emily Davis",
    email: "emily@example.com",
    avatar: "https://randomuser.me/api/portraits/women/2.jpg",
    enrolledCourses: [
      { id: 2, title: "Advanced React Concepts" },
      { id: 3, title: "Digital Marketing Fundamentals" },
      { id: 4, title: "Data Science with Python" },
    ],
    lastActive: new Date(Date.now() - 3600000),
    averageProgress: 65,
    status: "active",
  },
  {
    id: 5,
    name: "Michael Wilson",
    email: "michael@example.com",
    avatar: "https://randomuser.me/api/portraits/men/3.jpg",
    enrolledCourses: [
      { id: 1, title: "Introduction to Web Development" },
    ],
    lastActive: new Date(Date.now() - 604800000),
    averageProgress: 30,
    status: "inactive",
  },
]);

const messages = ref([
  {
    id: 1,
    student: {
      id: 1,
      name: "John Doe",
      email: "john@example.com",
      avatar: "https://randomuser.me/api/portraits/men/1.jpg",
    },
    course: {
      id: 1,
      title: "Introduction to Web Development",
    },
    content: "Hello, I'm having trouble with the JavaScript exercises in module 3. Could you provide some additional examples or resources to help me understand the concepts better?",
    timestamp: new Date(Date.now() - 3600000),
    status: "unread",
  },
  {
    id: 2,
    student: {
      id: 2,
      name: "Jane Smith",
      email: "jane@example.com",
      avatar: "https://randomuser.me/api/portraits/women/1.jpg",
    },
    course: null,
    content: "I wanted to inquire about the certificate requirements for the Digital Marketing course. How many assignments need to be completed to receive the certificate?",
    timestamp: new Date(Date.now() - 86400000),
    status: "read",
  },
  {
    id: 3,
    student: {
      id: 3,
      name: "Robert Johnson",
      email: "robert@example.com",
      avatar: "https://randomuser.me/api/portraits/men/2.jpg",
    },
    course: {
      id: 4,
      title: "Data Science with Python",
    },
    content: "The video lectures in week 5 seem to be missing some content. Around the 15-minute mark, the video cuts abruptly and skips to the next topic. Is this intentional or should I report it as a technical issue?",
    timestamp: new Date(Date.now() - 172800000),
    status: "read",
  },
  {
    id: 4,
    student: {
      id: 4,
      name: "Emily Davis",
      email: "emily@example.com",
      avatar: "https://randomuser.me/api/portraits/women/2.jpg",
    },
    course: {
      id: 2,
      title: "Advanced React Concepts",
    },
    content: "I completed all the requirements for the React course but haven't received my certificate yet. How long does it typically take for certificates to be issued after course completion?",
    timestamp: new Date(Date.now() - 3600000),
    status: "unread",
  },
]);

const courses = ref([
  { id: 1, title: "Introduction to Web Development" },
  { id: 2, title: "Advanced React Concepts" },
  { id: 3, title: "Digital Marketing Fundamentals" },
  { id: 4, title: "Data Science with Python" },
]);

// Filtering and search for students
const filterStatus = ref("");
const filterCourse = ref("");
const searchTerm = ref("");
const filteredStudents = computed(() => {
  let filtered = students.value;

  if (searchTerm.value) {
    const term = searchTerm.value.toLowerCase();
    filtered = filtered.filter(
      (student) =>
        student.name.toLowerCase().includes(term) ||
        student.email.toLowerCase().includes(term)
    );
  }

  if (filterStatus.value) {
    filtered = filtered.filter(
      (student) => student.status === filterStatus.value
    );
  }

  if (filterCourse.value) {
    filtered = filtered.filter((student) =>
      student.enrolledCourses.some((course) => course.title === filterCourse.value)
    );
  }

  return filtered;
});

// Pagination for students
const currentPage = ref(1);
const itemsPerPage = 10;
const totalPages = computed(() =>
  Math.ceil(filteredStudents.value.length / itemsPerPage)
);
const paginatedStudents = computed(() => {
  const start = (currentPage.value - 1) * itemsPerPage;
  const end = start + itemsPerPage;
  return filteredStudents.value.slice(start, end);
});

// Filtering for messages
const messageFilter = ref("all");
const messageSearch = ref("");
const filteredMessages = computed(() => {
  let filtered = messages.value;

  if (messageFilter.value !== "all") {
    filtered = filtered.filter((msg) => msg.status === messageFilter.value);
  }

  if (messageSearch.value) {
    const term = messageSearch.value.toLowerCase();
    filtered = filtered.filter(
      (msg) =>
        msg.student.name.toLowerCase().includes(term) ||
        (msg.course?.title.toLowerCase().includes(term) || '') ||
        msg.content.toLowerCase().includes(term)
    );
  }

  return filtered;
});

// Progress tab filters and data
const progressCourseFilter = ref("");
const progressTimeFilter = ref("30");

const activeStudentsCount = computed(() => {
  return students.value.filter((s) => s.status === "active").length;
});

const averageCompletion = computed(() => {
  const total = students.value.reduce((sum, student) => sum + student.averageProgress, 0);
  return Math.round(total / students.value.length);
});

const averageTimeSpent = computed(() => {
  // This would normally be calculated from actual data
  return 3.2;
});

const coursesWithProgress = computed(() => {
  return courses.value.map((course) => {
    const courseStudents = students.value.filter((s) =>
      s.enrolledCourses.some((c) => c.id === course.id)
    );
    const progressSum = courseStudents.reduce(
      (sum, student) => sum + student.averageProgress,
      0
    );
    const avgProgress = courseStudents.length > 0 ? Math.round(progressSum / courseStudents.length) : 0;

    return {
      ...course,
      enrolledStudents: courseStudents.length,
      averageProgress: avgProgress,
      startedCount: courseStudents.filter((s) => s.averageProgress < 30).length,
      inProgressCount: courseStudents.filter(
        (s) => s.averageProgress >= 30 && s.averageProgress < 80
      ).length,
      completedCount: courseStudents.filter((s) => s.averageProgress >= 80).length,
    };
  });
});

// Invite students modal
const showInviteModal = ref(false);
const inviteEmails = ref("");
const inviteCourse = ref("");
const inviteMessage = ref("");

const sendInvites = () => {
  console.log("Sending invites to:", inviteEmails.value);
  console.log("For course:", inviteCourse.value);
  console.log("With message:", inviteMessage.value);
  showInviteModal.value = false;
  inviteEmails.value = "";
  inviteCourse.value = "";
  inviteMessage.value = "";
};

// Message detail modal
const showMessageModal = ref(false);
const selectedMessage = ref<any>(null);
const replyContent = ref("");

const openMessageDetail = (message: any) => {
  selectedMessage.value = message;
  // Mark as read when opened
  if (message.status === "unread") {
    message.status = "read";
  }
  showMessageModal.value = true;
};

const toggleMessageStatus = (messageId: number) => {
  const message = messages.value.find((m) => m.id === messageId);
  if (message) {
    message.status = message.status === "unread" ? "read" : "unread";
  }
};

const archiveMessage = (messageId: number) => {
  const message = messages.value.find((m) => m.id === messageId);
  if (message) {
    message.status = "archived";
    showMessageModal.value = false;
  }
};

const sendReply = () => {
  if (selectedMessage.value && replyContent.value) {
    console.log("Sending reply:", replyContent.value);
    // In a real app, this would send the reply via API
    replyContent.value = "";
    showMessageModal.value = false;
  }
};

// Student actions
const viewStudentProfile = (studentId: number) => {
  // In a real app, this would navigate to the student profile
  console.log("Viewing profile for student:", studentId);
};

const openMessageModal = (student: any) => {
  // In a real app, this would open a message composer for this student
  console.log("Opening message composer for:", student.name);
};

// Utility functions
const formatDate = (date: Date | undefined) => {
  if (!date) return "";
  const options: Intl.DateTimeFormatOptions = { 
    year: 'numeric', 
    month: 'short', 
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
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
</script>