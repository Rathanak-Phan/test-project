<template>
  <div
    class="min-h-screen bg-gradient-to-br from-blue-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 p-8"
  >
    <!-- Header -->
    <header class="mb-10">
      <h1 class="text-3xl font-bold text-gray-900 dark:text-white">
        Course Progress
      </h1>
      <p class="mt-2 text-lg text-gray-600 dark:text-gray-300">
        Track your progress across all enrolled courses.
      </p>
    </header>

    <!-- Search and Sort -->
    <div
      class="flex flex-col sm:flex-row justify-between items-center mb-8 gap-4"
    >
      <input
        v-model="searchQuery"
        type="text"
        placeholder="Search courses..."
        class="w-full sm:w-64 px-4 py-2 rounded-lg bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
      <div class="flex space-x-2">
        <select
          v-model="sortOption"
          class="px-4 py-2 rounded-lg bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 text-gray-900 dark:text-white focus:outline-none"
        >
          <option value="progress-desc">Sort by Progress (High to Low)</option>
          <option value="progress-asc">Sort by Progress (Low to High)</option>
          <option value="title-asc">Sort by Title (A-Z)</option>
          <option value="title-desc">Sort by Title (Z-A)</option>
        </select>
      </div>
    </div>

    <!-- Courses Grid -->
    <div
      v-if="filteredCourses.length > 0"
      class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
    >
      <div
        v-for="course in filteredCourses"
        :key="course.id"
        class="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow duration-300"
      >
        <div class="flex items-center mb-4">
          <img
            :src="course.image"
            alt="Course image"
            class="w-16 h-16 rounded-lg object-cover mr-4"
          />
          <div>
            <h3 class="text-xl font-semibold text-gray-900 dark:text-white">
              {{ course.title }}
            </h3>
            <p class="text-sm text-gray-500 dark:text-gray-400">
              {{ course.description }}
            </p>
          </div>
        </div>

        <div class="mb-4">
          <p class="text-sm font-medium text-gray-700 dark:text-gray-200">
            Progress: {{ course.progress ?? 0 }}%
          </p>
          <div class="w-full bg-gray-200 rounded-full h-3 dark:bg-gray-700 mt-2">
            <div
              class="h-3 rounded-full"
              :class="{
                'bg-blue-600': (course.progress ?? 0) < 100,
                'bg-green-600': (course.progress ?? 0) === 100
              }"
              :style="{ width: (course.progress ?? 0) + '%' }"
            ></div>
          </div>
        </div>

        <div class="mb-4">
          <p class="text-sm text-gray-600 dark:text-gray-300">
            Lessons Completed:
            {{ (course.lessons ?? []).filter(l => l.completed).length }} /
            {{ (course.lessons ?? []).length }}
          </p>
          <p class="text-sm text-gray-600 dark:text-gray-300">
            Quizzes Completed:
            {{ (course.quizzes ?? []).filter(q => q.status === 'Completed').length }}
            / {{ (course.quizzes ?? []).length }}
          </p>
          <p class="text-sm text-gray-600 dark:text-gray-300">
            Assignments Submitted:
            {{ (course.assignments ?? []).filter(a => a.status === 'Submitted' || a.status === 'Completed').length }}
            / {{ (course.assignments ?? []).length }}
          </p>
        </div>

        <div class="flex space-x-3">
          <button
            class="flex-1 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
            @click="continueCourse(course.id)"
          >
            {{ (course.progress ?? 0) === 100 ? 'Review Course' : 'Continue Course' }}
          </button>
          <button
            class="flex-1 bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-white px-4 py-2 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 transition"
            @click="viewCourseDetails(course.id)"
          >
            View Details
          </button>
        </div>
      </div>
    </div>

    <div v-else class="text-center py-10">
      <p class="text-lg text-gray-500 dark:text-gray-400">
        No courses found. Try adjusting your search.
      </p>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from "vue";
import { useCourseStore } from "../../../../store/CourseEnrolled.js";
import { useRouter } from "vue-router";

const courseStore = useCourseStore();
const router = useRouter();

const searchQuery = ref("");
const sortOption = ref("progress-desc");

// Compute filtered and sorted courses (safe guards)
const filteredCourses = computed(() => {
  let courses = courseStore.enrolledCourses ?? [];

  // Apply search query
  if (searchQuery.value.trim()) {
    const query = searchQuery.value.toLowerCase();
    courses = courses.filter(
      (course) =>
        course.title?.toLowerCase().includes(query) ||
        course.description?.toLowerCase().includes(query)
    );
  }

  // Apply sorting
  return [...courses].sort((a, b) => {
    if (sortOption.value === "progress-desc") {
      return (b.progress ?? 0) - (a.progress ?? 0);
    } else if (sortOption.value === "progress-asc") {
      return (a.progress ?? 0) - (b.progress ?? 0);
    } else if (sortOption.value === "title-asc") {
      return (a.title ?? "").localeCompare(b.title ?? "");
    } else {
      return (b.title ?? "").localeCompare(a.title ?? "");
    }
  });
});

// Methods for actions
const continueCourse = (courseId) => {
  router.push(`/courses/${courseId}`);
};

const viewCourseDetails = (courseId) => {
  router.push(`/courses/${courseId}/details`);
};
</script>

<style scoped>
/* Additional Tailwind or custom styles if needed */
</style>
