<template>
  <div
    class="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6 flex flex-col h-full"
    :class="{ 'ring-2 ring-indigo-500': highlighted }"
  >
    <div class="border-b border-gray-200 dark:border-gray-700 pb-4 mb-4">
      <h3 class="font-semibold text-lg text-center dark:text-white">
        {{ title }}
      </h3>
    </div>
    
    <div class="flex-grow mb-6">
      <div 
        v-for="(feature, index) in featuresList" 
        :key="index"
        class="bg-gray-100 dark:bg-gray-700 rounded-xl px-3 py-2 mb-2 text-sm"
      >
        {{ feature }}
      </div>
    </div>
    
    <button
      class="mt-auto py-2 px-4 rounded-lg font-medium text-center"
      :class="highlighted 
        ? 'bg-indigo-600 text-white hover:bg-indigo-700' 
        : 'bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-white hover:bg-gray-300 dark:hover:bg-gray-600'"
    >
      {{ actionText }}
    </button>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  title: {
    type: String,
    required: true
  },
  features: {
    type: String,
    default: ''
  },
  actionText: {
    type: String,
    required: true
  },
  highlighted: {
    type: Boolean,
    default: false
  }
})

const featuresList = computed(() => {
  return props.features ? props.features.split(', ') : []
})
</script>