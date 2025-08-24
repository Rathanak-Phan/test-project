<template>
  <div class="flex items-center justify-center space-x-4">
    <div class="w-16 h-16 md:w-20 md:h-20 bg-white dark:bg-gray-700 rounded-xl flex items-center justify-center">
      <slot name="icon">
        <!-- Default icon slot -->
        <svg xmlns="http://www.w3.org/2000/svg" class="h-8 w-8 text-indigo-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
        </svg>
      </slot>
    </div>
    <div>
      <p class="text-2xl md:text-3xl font-bold text-indigo-600 dark:text-indigo-400">{{ number }}</p>
      <p class="font-medium dark:text-white">{{ text }}</p>
    </div>
  </div>
</template>

<script setup>
defineProps({
  number: {
    type: String,
    required: true
  },
  text: {
    type: String,
    required: true
  }
})
</script>