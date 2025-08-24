<template>
  <div class="w-full max-w-8xl mx-auto dark:bg-gray-900">
    <div class="relative">
      <!-- Carousel content -->
      <div class="flex overflow-hidden">
        <div
          class="flex transition-transform duration-300 ease-in-out"
          :style="{ transform: `translateX(-${currentIndex * 25}%)` }"
        >
          <div
            v-for="course in courses"
            :key="course.id"
            class="w-1/4 px-2 flex-shrink-0 hover:scale-101 transition-shadow duration-300 shadow-md hover:shadow-lg"
          >
            <router-link :to="{ name: 'Details', params: { id: course.id } }">
              <div
                class="border border-gray-200 dark:border-gray-700 rounded-lg overflow-hidden shadow dark:shadow-gray-800"
              >
                <div class="relative">
                  <img
                    :src="course.image"
                    :alt="course.title"
                    class="w-full h-48 object-cover object-center bg-blue-900 dark:bg-blue-800"
                  />
                  <span
                    v-if="course.isFree"
                    class="absolute top-2 right-2 text-red-500 text-xs font-bold"
                  >
                    Free
                  </span>
                </div>
                <div class="p-4 dark:bg-gray-800">
                  <h3 class="text-sm font-medium dark:text-white">
                    {{ course.title }}
                  </h3>
                  <p class="text-xs text-gray-500 dark:text-gray-400">
                    {{ course.description }}
                  </p>
                  <div class="flex items-center mt-2">
                    <svg
                      v-for="index in 5"
                      :key="index"
                      class="w-4 h-4"
                      :class="
                        index <= course.rating
                          ? 'text-yellow-400'
                          : 'text-gray-300 dark:text-gray-600'
                      "
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"
                      />
                    </svg>
                  </div>
                  <button
                    class="mt-4 w-full bg-green-500 hover:bg-green-600 text-white py-1 px-4 rounded-md text-sm dark:bg-green-600 dark:hover:bg-green-700"
                  >
                    Enroll
                  </button>
                </div>
              </div>
            </router-link>
          </div>
        </div>
      </div>

      <!-- Navigation buttons -->
      <button
        @click="goToPrev"
        :class="[
          'absolute top-1/2 left-0 -ml-4 -translate-y-1/2 bg-white dark:bg-gray-800 rounded-full p-2 shadow dark:shadow-gray-700',
          currentIndex === 0
            ? 'text-gray-300 dark:text-gray-600'
            : 'text-gray-700 dark:text-gray-300',
        ]"
        :disabled="currentIndex === 0"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
        >
          <polyline points="15 18 9 12 15 6"></polyline>
        </svg>
      </button>

      <button
        @click="goToNext"
        :class="[
          'absolute top-1/2 right-0 -mr-4 -translate-y-1/2 bg-white dark:bg-gray-800 rounded-full p-2 shadow dark:shadow-gray-700',
          currentIndex === maxIndex
            ? 'text-gray-300 dark:text-gray-600'
            : 'text-gray-700 dark:text-gray-300',
        ]"
        :disabled="currentIndex === maxIndex"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
        >
          <polyline points="9 18 15 12 9 6"></polyline>
        </svg>
      </button>

      <!-- Pagination dots -->
      <div class="flex justify-center items-center mt-6 space-x-2">
        <button
          @click="goToPrev"
          class="text-gray-600 dark:text-gray-400 p-1"
          :disabled="currentIndex === 0"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <polyline points="15 18 9 12 15 6"></polyline>
          </svg>
        </button>

        <button
          v-for="index in Math.min(5, maxIndex + 1)"
          :key="index"
          @click="goToIndex(index - 1)"
          :class="[
            'rounded-full w-6 h-6 flex items-center justify-center border',
            currentIndex === index - 1
              ? 'border-blue-600 text-blue-600 dark:border-blue-500 dark:text-blue-500'
              : 'border-gray-300 text-gray-600 dark:border-gray-700 dark:text-gray-400',
          ]"
        >
          {{ index }}
        </button>

        <button
          @click="goToNext"
          class="text-gray-600 dark:text-gray-400 p-1"
          :disabled="currentIndex === maxIndex"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <polyline points="9 18 15 12 9 6"></polyline>
          </svg>
        </button>
      </div>
    </div>
  </div>
</template>

<script>
import { courses } from "../../store/courses.js";

export default {
  data() {
    return {
      currentIndex: 0,
      courses: courses,
    };
  },
  computed: {
    visibleCourses() {
      return 4;
    },
    maxIndex() {
      return this.courses.length - this.visibleCourses;
    },
  },
  methods: {
    goToNext() {
      this.currentIndex = Math.min(this.currentIndex + 1, this.maxIndex);
    },
    goToPrev() {
      this.currentIndex = Math.max(this.currentIndex - 1, 0);
    },
    goToIndex(index) {
      this.currentIndex = Math.min(Math.max(0, index), this.maxIndex);
    },
  },
};
</script>
