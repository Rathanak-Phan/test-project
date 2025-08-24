<template>
  <div
    class="min-h-screen bg-gradient-to-br from-blue-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 p-8"
  >
    <!-- Header -->
    <header class="mb-10">
      <h1 class="text-3xl font-bold text-gray-900 dark:text-white">
        Quizzes & Exams
      </h1>
      <p class="mt-2 text-lg text-gray-600 dark:text-gray-300">
        Monitor your quiz and exam progress across all your courses.
      </p>
    </header>

    <!-- Filter and Search -->
    <div
      class="flex flex-col sm:flex-row justify-between items-center mb-8 gap-4"
    >
      <div class="flex space-x-2">
        <button
          v-for="filter in filters"
          :key="filter"
          class="px-4 py-2 rounded-full text-sm font-medium transition"
          :class="{
            'bg-blue-600 text-white': activeFilter === filter,
            'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-200 hover:bg-gray-300 dark:hover:bg-gray-600':
              activeFilter !== filter
          }"
          @click="activeFilter = filter"
        >
          {{ filter }}
        </button>
      </div>
      <input
        v-model="searchQuery"
        type="text"
        placeholder="Search quizzes..."
        class="w-full sm:w-64 px-4 py-2 rounded-lg bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
    </div>

    <!-- Quizzes Grid -->
    <div
      v-if="filteredQuizzes.length > 0"
      class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
    >
      <div
        v-for="quiz in filteredQuizzes"
        :key="`${quiz.courseId}-${quiz.id}`"
        class="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow duration-300"
      >
        <div class="flex justify-between items-start">
          <div>
            <h3 class="text-xl font-semibold text-gray-900 dark:text-white">
              {{ quiz.title }}
            </h3>
            <p class="text-sm text-gray-500 dark:text-gray-400 mt-1">
              {{ quiz.courseTitle }}
            </p>
          </div>
          <span
            class="px-3 py-1 rounded-full text-xs font-medium"
            :class="{
              'bg-red-100 text-red-600 dark:bg-red-900 dark:text-red-300':
                quiz.status === 'Not Started',
              'bg-yellow-100 text-yellow-600 dark:bg-yellow-900 dark:text-yellow-300':
                quiz.status === 'In Progress',
              'bg-green-100 text-green-600 dark:bg-green-900 dark:text-green-300':
                quiz.status === 'Completed'
            }"
          >
            {{ quiz.status }}
          </span>
        </div>
        <p class="text-sm text-gray-600 dark:text-gray-300 mt-2">
          {{ quiz.description }}
        </p>
        <div class="mt-4">
          <p class="text-sm font-medium text-gray-700 dark:text-gray-200">
            Score:
            <span
              class="text-base"
              :class="{
                'text-gray-500 dark:text-gray-400': quiz.score === 0,
                'text-green-600 dark:text-green-400': quiz.score > 0
              }"
            >
              {{ quiz.score }}%
            </span>
          </p>
        </div>
        <div class="mt-6 flex space-x-3">
          <button
            v-if="quiz.status !== 'Completed'"
            class="flex-1 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
            @click="startQuiz(quiz.courseId, quiz.id)"
          >
            {{ quiz.status === 'In Progress' ? 'Continue Quiz' : 'Start Quiz' }}
          </button>
          <button
            class="flex-1 bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-white px-4 py-2 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 transition"
            @click="viewQuiz(quiz.courseId, quiz.id)"
          >
            View Details
          </button>
        </div>
      </div>
    </div>
    <div v-else class="text-center py-10">
      <p class="text-lg text-gray-500 dark:text-gray-400">
        No quizzes found. Try adjusting your search or filter.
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

const filters = ["All", "Not Started", "In Progress", "Completed"];
const activeFilter = ref("All");
const searchQuery = ref("");

// Compute quizzes with course information (safe guards)
const allQuizzes = computed(() => {
  return (courseStore.enrolledCourses ?? []).flatMap((course) =>
    (course.quizzes ?? []).map((quiz) => ({
      ...quiz,
      courseId: course.id,
      courseTitle: course.title
    }))
  );
});

// Filter and search quizzes
const filteredQuizzes = computed(() => {
  let quizzes = allQuizzes.value ?? [];

  // Apply status filter
  if (activeFilter.value !== "All") {
    quizzes = quizzes.filter((quiz) => quiz.status === activeFilter.value);
  }

  // Apply search query
  if (searchQuery.value.trim()) {
    const query = searchQuery.value.toLowerCase();
    quizzes = quizzes.filter(
      (quiz) =>
        quiz.title?.toLowerCase().includes(query) ||
        quiz.courseTitle?.toLowerCase().includes(query) ||
        quiz.description?.toLowerCase().includes(query)
    );
  }

  return quizzes;
});

// Methods for actions
const startQuiz = (courseId, quizId) => {
  courseStore.updateQuizStatus(courseId, quizId, "In Progress");
  router.push(`/courses/${courseId}/quizzes/${quizId}`);
};

const viewQuiz = (courseId, quizId) => {
  router.push(`/courses/${courseId}/quizzes/${quizId}`);
};
</script>

<style scoped>
/* Additional Tailwind or custom styles if needed */
</style>
