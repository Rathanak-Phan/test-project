<template>
  <div
    class="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-300 py-12"
  >
    <div v-if="course" class="max-w-7xl mx-auto p-6">
      <!-- Course Detail Card -->
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
        <!-- Left: Course Image and Thumbnails -->
        <div class="lg:col-span-2">
          <div
            class="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden"
          >
            <div class="relative">
              <img
                :src="course.image"
                :alt="course.title"
                class="w-full h-80 object-cover"
              />
              <div
                class="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"
              ></div>
            </div>

            <!-- Thumbnail Navigation -->
            <div class="p-4">
              <div class="flex space-x-3">
                <div
                  v-for="(thumb, index) in [
                    course.image,
                    course.image,
                    course.image,
                    course.image,
                  ]"
                  :key="index"
                  class="w-20 h-16 bg-gray-200 dark:bg-gray-700 rounded-lg overflow-hidden cursor-pointer border-2 transition-all"
                  :class="
                    index === 0
                      ? 'border-blue-500'
                      : 'border-transparent hover:border-blue-300'
                  "
                >
                  <img
                    :src="thumb"
                    :alt="`Thumbnail ${index + 1}`"
                    class="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Right: Course Info and Purchase -->
        <div class="lg:col-span-1">
          <div
            class="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 sticky top-6"
          >
            <div class="mb-4">
              <span
                class="inline-block bg-green-100 text-green-800 text-xs font-medium px-2.5 py-0.5 rounded-full dark:bg-green-900 dark:text-green-300"
              >
                {{ course.title }}
              </span>
            </div>

            <div class="mb-6">
              <div class="flex items-center mb-2">
                <span class="text-3xl font-bold text-gray-900 dark:text-white"
                  >${{ course.price || 50 }}</span
                >
              </div>
              <div class="text-sm text-gray-600 dark:text-gray-400 mb-4">
                Fast
              </div>
            </div>

            <router-link to="/payments_card">
              <button
                class="w-full bg-gray-900 text-white py-3 px-6 rounded-lg font-medium hover:bg-gray-800 transition-colors mb-4"
              >
                Enroll now
              </button>
            </router-link>

            <div class="border-t dark:border-gray-700 pt-4">
              <div class="text-sm text-gray-600 dark:text-gray-400 mb-2">
                Title
              </div>
              <div class="text-sm text-gray-900 dark:text-white">
                {{ course.description }}
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Popular Courses Section -->
      <div class="mb-12">
        <div class="flex items-center justify-between mb-6">
          <h2 class="text-2xl font-semibold dark:text-white">Popular course</h2>
          <button class="text-blue-600 hover:text-blue-800 text-sm font-medium">
            More course
          </button>
        </div>

        <!-- First Row - 4 courses -->
        <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 mb-6">
          <div
            v-for="popular in popularCourses.slice(0, 4)"
            :key="popular.id"
            class="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300"
          >
            <router-link :to="{ name: 'Details', params: { id: popular.id } }">
              <div class="relative">
                <img
                  :src="popular.image"
                  :alt="popular.title"
                  class="w-full h-48 object-cover"
                />
                <div class="absolute top-3 left-3">
                  <span
                    class="bg-blue-600 text-white text-xs font-medium px-2 py-1 rounded"
                    >Beginner level</span
                  >
                </div>
                <div class="absolute top-3 right-3">
                  <span
                    class="bg-green-500 text-white text-xs font-medium px-2 py-1 rounded"
                    >Free</span
                  >
                </div>
              </div>

              <div class="p-4">
                <h3 class="font-semibold text-gray-900 dark:text-white mb-2">
                  {{ popular.title }}
                </h3>
                <p class="text-sm text-gray-600 dark:text-gray-400 mb-3">
                  From beginner to advanced
                </p>

                <div class="flex items-center justify-between">
                  <button
                    class="bg-green-600 text-white px-4 py-1.5 rounded text-sm font-medium hover:bg-green-700 transition-colors"
                  >
                    Enroll
                  </button>
                </div>
              </div>
            </router-link>
          </div>
        </div>

        <!-- Second Row - 3 courses + arrow -->
        <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          <div
            v-for="popular in popularCourses.slice(4, 7)"
            :key="popular.id"
            class="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300"
          >
            <router-link :to="{ name: 'Details', params: { id: popular.id } }">
              <div class="relative">
                <img
                  :src="popular.image"
                  :alt="popular.title"
                  class="w-full h-48 object-cover"
                />
                <div class="absolute top-3 left-3">
                  <span
                    class="bg-blue-600 text-white text-xs font-medium px-2 py-1 rounded"
                    >Beginner level</span
                  >
                </div>
                <div class="absolute top-3 right-3">
                  <span
                    class="bg-red-500 text-white text-xs font-medium px-2 py-1 rounded"
                    >Free</span
                  >
                </div>
              </div>

              <div class="p-4">
                <h3 class="font-semibold text-gray-900 dark:text-white mb-2">
                  {{ popular.title }}
                </h3>
                <p class="text-sm text-gray-600 dark:text-gray-400 mb-3">
                  From beginner to advanced
                </p>

                <div class="flex items-center justify-between">
                  <button
                    class="bg-green-600 text-white px-4 py-1.5 rounded text-sm font-medium hover:bg-green-700 transition-colors"
                  >
                    Enroll
                  </button>
                </div>
              </div>
            </router-link>
          </div>

          <!-- Navigation Arrow -->
          <div class="flex items-center justify-center">
            <button
              class="w-12 h-12 bg-gray-100 dark:bg-gray-700 rounded-full flex items-center justify-center hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
            >
              <svg
                class="w-6 h-6 text-gray-600 dark:text-gray-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M9 5l7 7-7 7"
                ></path>
              </svg>
            </button>
          </div>
        </div>
      </div>

      <!-- Rating Section -->
      <div>
        <h2 class="text-2xl font-semibold mb-6 dark:text-white">Rating</h2>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div
            v-for="review in reviews"
            :key="review.id"
            class="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6"
          >
            <div class="mb-4">
              <h3 class="font-semibold text-gray-900 dark:text-white mb-1">
                Title
              </h3>
              <p class="text-sm text-gray-600 dark:text-gray-400">
                Review Study
              </p>
            </div>

            <div class="flex items-center mb-4">
              <div class="flex">
                <span
                  v-for="star in 5"
                  :key="star"
                  class="text-yellow-400 text-lg"
                >
                  {{ star <= review.rating ? "★" : "☆" }}
                </span>
              </div>
            </div>

            <div class="flex items-center">
              <img
                :src="review.avatar"
                :alt="review.author"
                class="w-8 h-8 rounded-full mr-3"
              />
              <div>
                <div class="font-medium text-gray-900 dark:text-white text-sm">
                  {{ review.author }}
                </div>
                <div class="text-xs text-gray-500 dark:text-gray-400">User</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Loading state -->
    <div v-else class="text-center text-gray-500 dark:text-gray-400 py-20">
      Loading course...
    </div>
  </div>
</template>

<script>
import { courses } from "../store/courses.js";

export default {
  data() {
    return {
      courses: courses,
      course: null,
      reviews: [
        {
          id: 1,
          rating: 5,
          author: "user 1",
          avatar:
            "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face",
        },
        {
          id: 2,
          rating: 4,
          author: "user 2",
          avatar:
            "https://images.unsplash.com/photo-1494790108755-2616b612b412?w=100&h=100&fit=crop&crop=face",
        },
        {
          id: 3,
          rating: 5,
          author: "user 3",
          avatar:
            "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face",
        },
      ],
    };
  },
  computed: {
    popularCourses() {
      if (!this.course) return [];
      return this.courses.filter((c) => c.id !== this.course.id);
    },
  },
  watch: {
    // Watch for route changes when clicking popular courses
    "$route.params.id"(newId) {
      const courseId = parseInt(newId);
      this.course = this.courses.find((c) => c.id === courseId) || null;
    },
  },
  mounted() {
    const courseId = parseInt(this.$route.params.id);
    this.course = this.courses.find((c) => c.id === courseId) || null;
  },
};
</script>

<style scoped>
/* Optional: smoother image hover effect */
img {
  transition: transform 0.3s ease;
}
img:hover {
  transform: scale(1.03);
}
</style>
