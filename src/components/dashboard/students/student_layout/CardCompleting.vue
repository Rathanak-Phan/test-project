<template>
  <div class="w-full max-w-10xl mx-auto px-4 py-8 dark:bg-gray-900">
    <h2 class="text-xl font-semibold mb-4 dark:text-white">My Courses</h2>

    <div v-if="courseStore.enrolledCourses.length" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      <RouterLink
        v-for="course in courseStore.enrolledCourses"
        :key="course.id"
        :to="`/courses/${course.id}`"
        class="border border-gray-200 dark:border-gray-700 rounded-lg overflow-hidden shadow dark:shadow-gray-800 transform hover:scale-105 transition-transform duration-300"
      >
        <img
          :src="course.image"
          :alt="course.title"
          class="w-full h-40 object-cover bg-blue-900 dark:bg-blue-800"
        />
        <div class="p-4 dark:bg-gray-800">
          <h3 class="text-base font-semibold dark:text-white">{{ course.title }}</h3>
          <p class="text-sm text-gray-500 dark:text-gray-400">{{ course.description }}</p>

          <div class="mt-2 text-xs text-gray-600 dark:text-gray-300">
            Progress: <span class="font-medium">{{ course.progress }}%</span>
            <div class="w-full h-2 bg-gray-200 dark:bg-gray-700 rounded-full mt-1">
              <div
                class="h-full bg-green-500 rounded-full transition-all duration-300"
                :style="{ width: course.progress + '%' }"
              ></div>
            </div>
          </div>

          <button
            class="mt-4 w-full bg-blue-500 hover:bg-blue-600 text-white py-1 px-4 rounded-md text-sm dark:bg-blue-600 dark:hover:bg-blue-700"
          >
            {{ course.progress === 100 ? 'Completed' : 'Continue Learning' }}
          </button>
        </div>
      </RouterLink>
    </div>

    <div v-else class="text-gray-600 dark:text-gray-400">
      You haven't enrolled in any courses yet.
    </div>
  </div>
</template>

<script>
import { RouterLink } from 'vue-router';
import { useCourseStore } from '../../../../store/CourseEnrolled.js';

export default {
  components: {
    RouterLink,
  },
  setup() {
    const courseStore = useCourseStore();
    return { courseStore };
  },
};
</script>