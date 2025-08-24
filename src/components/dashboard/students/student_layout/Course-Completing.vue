<template>
  <div class="flex h-screen bg-gray-100 dark:bg-gray-900">
    <!-- Sidebar -->
    <div class="w-64 bg-white dark:bg-gray-800 shadow-md">
      <div class="p-4 border-b border-gray-200 dark:border-gray-700">
        <h2 class="text-xl font-semibold text-gray-800 dark:text-white">Course Dashboard</h2>
      </div>
      <nav class="p-4">
        <div class="mb-6">
          <h3 class="text-sm font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-2">
            Course Content 
            <router-link
              to="/dashboard/course-enrolled"
              class="text-blue-600 dark:text-blue-400 hover:underline opacity-40"
            >
            Back to Courses
            </router-link>
          </h3>
          <ul class="space-y-1">
            <li>
              <button
                @click="activeTab = 'lessons'"
                :class="[
                  'w-full text-left px-3 py-2 rounded-md text-sm font-medium',
                  activeTab === 'lessons'
                    ? 'bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-200'
                    : 'text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-700',
                ]"
              >
                <div class="flex items-center">
                  <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"
                    />
                  </svg>
                  Video Lessons
                </div>
              </button>
            </li>
            <li>
              <button
                @click="activeTab = 'materials'"
                :class="[
                  'w-full text-left px-3 py-2 rounded-md text-sm font-medium',
                  activeTab === 'materials'
                    ? 'bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-200'
                    : 'text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-700',
                ]"
              >
                <div class="flex items-center">
                  <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                    />
                  </svg>
                  Class Materials
                </div>
              </button>
            </li>
            <li>
              <button
                @click="activeTab = 'assignments'"
                :class="[
                  'w-full text-left px-3 py-2 rounded-md text-sm font-medium',
                  activeTab === 'assignments'
                    ? 'bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-200'
                    : 'text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-700',
                ]"
              >
                <div class="flex items-center">
                  <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
                    />
                  </svg>
                  Assignments
                </div>
              </button>
            </li>
            <li>
              <button
                @click="activeTab = 'quizzes'"
                :class="[
                  'w-full text-left px-3 py-2 rounded-md text-sm font-medium',
                  activeTab === 'quizzes'
                    ? 'bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-200'
                    : 'text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-700',
                ]"
              >
                <div class="flex items-center">
                  <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  Quizzes
                </div>
              </button>
            </li>
          </ul>
        </div>

        <div>
          <h3 class="text-sm font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-2">
            Course Progress
          </h3>
          <div class="bg-gray-200 dark:bg-gray-700 rounded-full h-2.5 mb-2">
            <div class="bg-blue-600 h-2.5 rounded-full" :style="{ width: `${course.progress}%` }"></div>
          </div>
          <p class="text-xs text-gray-600 dark:text-gray-300">{{ course.progress }}% Complete</p>
        </div>
      </nav>
    </div>

    <!-- Main Content -->
    <div class="flex-1 overflow-auto">
      <!-- Course Header -->
      <div class="bg-white dark:bg-gray-800 shadow-sm p-6">
        <div class="max-w-7xl mx-auto">
          <div class="flex items-center justify-between">
            <div>
              <h1 class="text-2xl font-bold text-gray-900 dark:text-white">{{ course.title }}</h1>
              <p class="text-gray-600 dark:text-gray-300 mt-1">{{ course.description }}</p>
            </div>
            <div class="flex items-center space-x-4">
              <span
                class="px-3 py-1 bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200 rounded-full text-sm font-medium"
              >
                Enrolled
              </span>
              <button class="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-md text-sm font-medium">
                Continue Learning
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- Main Content Area -->
      <div class="max-w-7xl mx-auto p-6">
        <!-- Lessons Tab -->
        <div v-if="activeTab === 'lessons'" class="space-y-6">
          <h2 class="text-xl font-semibold text-gray-900 dark:text-white mb-4">Video Lessons</h2>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div v-for="(lesson, index) in course.lessons" :key="lesson.id" class="border border-gray-200 dark:border-gray-700 rounded-lg overflow-hidden">
              <div class="relative">
                <div class="bg-gray-300 dark:bg-gray-600 h-48 flex items-center justify-center">
                  <svg class="w-16 h-16 text-gray-400 dark:text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z"
                    />
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span
                    v-if="lesson.completed"
                    class="absolute top-2 right-2 bg-green-500 text-white text-xs px-2 py-1 rounded-full"
                  >
                    Completed
                  </span>
                </div>
                <div class="p-4">
                  <div class="flex justify-between items-start">
                    <h3 class="font-medium text-gray-900 dark:text-white">Lesson {{ index + 1 }}: {{ lesson.title }}</h3>
                    <span class="text-sm text-gray-500 dark:text-gray-400">{{ lesson.duration }}</span>
                  </div>
                  <p class="text-sm text-gray-600 dark:text-gray-300 mt-1">{{ lesson.description }}</p>
                  <div class="mt-4 flex justify-between items-center">
                    <button
                      @click="courseStore.markLessonComplete(course.id, lesson.id)"
                      class="px-3 py-1 bg-blue- Groom600 hover:bg-blue-700 text-white rounded text-sm"
                    >
                      {{ lesson.completed ? 'Re-watch' : 'Mark Complete' }}
                    </button>
                    <span class="text-xs text-gray-500 dark:text-gray-400">{{ lesson.views }} views</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Materials Tab -->
        <div v-if="activeTab === 'materials'" class="space-y-6">
          <h2 class="text-xl font-semibold text-gray-900 dark:text-white mb-4">Class Materials</h2>

          <div class="space-y-4">
            <div
              v-for="material in course.materials"
              :key="material.id"
              class="border border-gray-200 dark:border-gray-700 rounded-lg p-4 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
            >
              <div class="flex items-start">
                <div class="flex-shrink-0 pt-1">
                  <svg class="w-6 h-6 text-gray-500 dark:text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z"
                    />
                  </svg>
                </div>
                <div class="ml-4 flex-1">
                  <div class="flex items-center justify-between">
                    <h3 class="text-sm font-medium text-gray-900 dark:text-white">{{ material.title }}</h3>
                    <span class="text-xs text-gray-500 dark:text-gray-400">{{ material.size }}</span>
                  </div>
                  <p class="text-sm text-gray-600 dark:text-gray-300 mt-1">{{ material.description }}</p>
                  <div class="mt-2 flex space-x-3">
                    <button
                      @click="courseStore.markMaterialViewed(course.id, material.id)"
                      class="text-sm text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300"
                    >
                      Download
                    </button>
                    <button v-if="material.viewed" class="text-sm text-green-600 dark:text-green-400 flex items-center">
                      <svg class="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
                      </svg>
                      Viewed
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Assignments Tab -->
        <div v-if="activeTab === 'assignments'" class="space-y-6">
          <h2 class="text-xl font-semibold text-gray-900 dark:text-white mb-4">Assignments</h2>

          <div class="space-y-4">
            <div
              v-for="assignment in course.assignments"
              :key="assignment.id"
              class="border border-gray-200 dark:border-gray-700 rounded-lg p-4 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
            >
              <div class="flex items-start">
                <div class="flex-shrink-0 pt-1">
                  <svg class="w-6 h-6 text-gray-500 dark:text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                    />
                  </svg>
                </div>
                <div class="ml-4 flex-1">
                  <div class="flex items-center justify-between">
                    <h3 class="text-sm font-medium text-gray-900 dark:text-white">{{ assignment.title }}</h3>
                    <span
                      :class="[
                        'text-xs px-2 py-1 rounded-full',
                        assignment.status === 'Submitted'
                          ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
                          : assignment.status === 'Pending'
                          ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200'
                          : 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200',
                      ]"
                    >
                      {{ assignment.status }}
                    </span>
                  </div>
                  <p class="text-sm text-gray-600 dark:text-gray-300 mt-1">Due: {{ assignment.dueDate }}</p>
                  <p class="text-sm text-gray-600 dark:text-gray-300 mt-1">{{ assignment.description }}</p>
                  <div class="mt-3 flex space-x-3">
                    <button
                      v-if="assignment.status !== 'Submitted'"
                      @click="courseStore.submitAssignment(course.id, assignment.id)"
                      class="px-3 py-1 bg-blue-600 hover:bg-blue-700 text-white rounded text-sm"
                    >
                      Submit Assignment
                    </button>
                    <button
                      class="text-sm text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300"
                    >
                      View Details
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Quizzes Tab -->
        <div v-if="activeTab === 'quizzes'" class="space-y-6">
          <h2 class="text-xl font-semibold text-gray-900 dark:text-white mb-4">Quizzes</h2>

          <div class="space-y-4">
            <div
              v-for="quiz in course.quizzes"
              :key="quiz.id"
              class="border border-gray-200 dark:border-gray-700 rounded-lg p-4 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
            >
              <div class="flex items-start">
                <div class="flex-shrink-0 pt-1">
                  <svg class="w-6 h-6 text-gray-500 dark:text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div class="ml-4 flex-1">
                  <div class="flex items-center justify-between">
                    <h3 class="text-sm font-medium text-gray-900 dark:text-white">{{ quiz.title }}</h3>
                    <span
                      :class="[
                        'text-xs px-2 py-1 rounded-full',
                        quiz.status === 'Completed'
                          ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
                          : quiz.status === 'Failed'
                          ? 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
                          : 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200',
                      ]"
                    >
                      {{ quiz.status }}
                    </span>
                  </div>
                  <p class="text-sm text-gray-600 dark:text-gray-300 mt-1">{{ quiz.description }}</p>
                  <div class="mt-2">
                    <div v-if="quiz.status === 'Completed'" class="flex items-center">
                      <span class="text-sm font-medium text-gray-600 dark:text-gray-300 mr-2">Score:</span>
                      <div class="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2.5">
                        <div
                          class="bg-green-600 h-2.5 rounded-full"
                          :style="{ width: `${quiz.score}%` }"
                        ></div>
                      </div>
                      <span class="text-sm font-medium text-gray-600 dark:text-gray-300 ml-2">
                        {{ quiz.score }}%
                      </span>
                    </div>
                  </div>
                  <div class="mt-3 flex space-x-3">
                    <button
                      v-if="quiz.status !== 'Completed'"
                      @click="courseStore.updateQuizStatus(course.id, quiz.id, 'Completed', 80)"
                      class="px-3 py-1 bg-blue-600 hover:bg-blue-700 text-white rounded text-sm"
                    >
                      Take Quiz
                    </button>
                    <button
                      class="text-sm text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300"
                    >
                      View Results
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { useCourseStore } from '../../../../store/CourseEnrolled.js';

export default {
  props: {
    courseId: {
      type: [String, Number],
      required: true,
    },
  },
  data() {
    return {
      activeTab: 'lessons',
    };
  },
  setup(props) {
    const courseStore = useCourseStore();
    const course = courseStore.getCourseById(props.courseId);
    return { courseStore, course };
  },
};
</script>