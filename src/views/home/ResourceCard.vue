<template>
  <div
    class="flex flex-col bg-white dark:bg-gray-800 rounded-lg shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden group"
  >
    <!-- Image -->
    <img
      :src="imageSrc"
      :alt="title"
      class="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-500"
    />

    <!-- Content -->
    <div class="flex flex-col flex-1 p-4">
      <h3
        class="font-semibold text-lg md:text-xl lg:text-2xl text-gray-900 dark:text-gray-100 text-center my-7"
      >
        {{ title }}
      </h3>

      <!-- CTA Link -->
      <button
        class="text-blue-600 dark:text-blue-400 font-medium text-center mt-auto hover:text-blue-800 dark:hover:text-blue-300 transition-colors duration-300 flex items-center justify-self-center gap-1"
      >
        {{ linkText }}
        <span class="transition-transform duration-300 group-hover:translate-x-1">&gt;</span>
      </button>
    </div>
  </div>
</template>

<script setup>
defineProps({
  title: {
    type: String,
    required: true
  },
  linkText: {
    type: String,
    required: true
  },
  imageSrc: {
    type: String,
    required: true
  }
})
</script>
