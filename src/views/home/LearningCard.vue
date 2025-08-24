<template>
  <div
    class="flex items-center justify-between bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md hover:scale-105 transition duration-300"
  >
    <div class="flex items-center">
      <div
        class="w-12 h-12 rounded-full flex items-center justify-center"
        :class="iconColor"
      >
        <div class="w-6 h-6 bg-white rounded-sm"></div>
      </div>
      <div class="ml-4">
        <p class="font-medium text-gray-800 dark:text-gray-200">
          {{ title }}
        </p>
        <p v-if="description" class="text-gray-600 dark:text-gray-400 text-sm">
          {{ description }}
        </p>
      </div>
    </div>
    <div class="text-gray-500">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        class="h-6 w-6"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
      >
        <path
          stroke-linecap="round"
          stroke-linejoin="round"
          stroke-width="2"
          d="M9 5l7 7-7 7"
        />
      </svg>
    </div>
  </div>
</template>

<script setup>
defineProps({
  title: {
    type: String,
    required: true
  },
  description: {
    type: String,
    default: ''
  },
  iconColor: {
    type: String,
    default: 'bg-blue-600'
  }
})
</script>