<template>
  <div class="container mx-auto px-4 py-8 text-center">
    <h2 class="text-2xl font-bold my-5 dark:text-white">Follow the latest trends</h2>
    <p class="text-xl text-blue-700 dark:text-blue-400 mb-6">With our daily newsletter</p>
    
    <div class="flex flex-col sm:flex-row justify-center items-center space-y-4 sm:space-y-0 sm:space-x-4">
      <input
        type="email"
        placeholder="your@example.com"
        class="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md dark:bg-gray-700 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 w-full sm:w-64"
      />
      <button
        class="px-6 py-2 bg-green-800 dark:bg-green-700 text-white rounded-md hover:bg-gray-700 dark:hover:bg-gray-600 transition w-full sm:w-auto"
      >
        Subscribe
      </button>
    </div>
  </div>
</template>