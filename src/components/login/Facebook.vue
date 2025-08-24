<template>
  <div class="min-h-screen flex items-center justify-center bg-gray-100 dark:bg-gray-900 px-4">
    <div class="bg-white dark:bg-gray-800 w-full max-w-md rounded-lg shadow border border-gray-300 dark:border-gray-600">
      <!-- Header -->
      <div class="flex items-center p-4 border-b border-gray-200 dark:border-gray-600">
        <img src="https://www.facebook.com/images/fb_icon_325x325.png" class="w-6 h-6 mr-2 rounded" alt="Facebook Logo" />
        <span class="text-lg font-semibold text-gray-800 dark:text-white">E-edu</span>
      </div>

      <!-- Body -->
      <div class="p-4">
        <p class="text-gray-700 dark:text-gray-300 font-medium mb-2">E-edu is requesting access to:</p>
        <ul class="list-disc pl-6 text-gray-600 dark:text-gray-400 text-sm mb-3">
          <li>Name and profile picture</li>
          <li>Email address</li>
        </ul>
        <a href="#" class="text-blue-600 dark:text-blue-400 text-sm hover:underline">Edit Access</a>

        <!-- Buttons -->
        <div class="mt-6 flex space-x-4">
          <button class="flex-1 bg-blue-600 text-white py-2 px-4 rounded hover:bg-blue-700">
            Continue as...
          </button>
          <router-link to="/log-in">
            <button class="flex-1 bg-black text-white py-2 px-4 rounded hover:bg-gray-800">
              Cancel
            </button>
          </router-link>
        </div>

        <!-- Footer Notice -->
        <p class="text-xs text-gray-500 dark:text-gray-400 mt-4">
          By continuing, E-edu will receive ongoing access to the information you share and Meta will record when E-edu accesses it.
          <a href="#" class="text-blue-600 dark:text-blue-400 hover:underline ml-1">Learn more</a>
        </p>
        <p class="text-xs text-gray-500 dark:text-gray-400 mt-2">
          See E-edu’s <a href="#" class="text-blue-600 dark:text-blue-400 hover:underline">Privacy Policy</a> and
          <a href="#" class="text-blue-600 dark:text-blue-400 hover:underline">terms of service</a>.
        </p>
      </div>
    </div>
  </div>
</template>
