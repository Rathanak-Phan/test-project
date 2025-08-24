<template>
  <div class="w-64 bg-white dark:bg-gray-800 shadow-md">
    <div class="p-4 border-b border-gray-200 dark:border-gray-700">
      <h2 class="text-xl font-semibold text-gray-800 dark:text-white">Instructor Dashboard</h2>
    </div>
    <nav class="p-4">
      <div class="mb-6">
        <ul class="space-y-1">
          <li v-for="item in menuItems" :key="item.to">
            <router-link
              :to="item.to"
              active-class="active-link"
              class="w-full block text-left px-3 py-2 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-700"
            >
              <div class="flex items-center">
                <i :class="['fa-solid w-5 h-5 mr-2', item.icon]"></i>
                {{ item.label }}
              </div>
            </router-link>
          </li>
        </ul>
      </div>
    </nav>
  </div>
</template>

<script setup>
  const menuItems = [
    {
      to: '/dashboard',
      label: 'Overview',
      icon: 'fa-gauge', // Dashboard icon (Font Awesome gauge)
    },
    { 
      to: '/dashboard/course-enrolled',
      label: 'Enrolled Courses', 
      icon: 'fa-book', // Book icon (Font Awesome)
    },
    { 
      to: '/dashboard/assignments',
      label: 'Assignments',
      icon: 'fa-file-lines', // Document icon (Font Awesome)
    },
    { 
      to: '/dashboard/course-qe',
      label: 'Quizzes & Exams',
      icon: 'fa-question-circle', // Question mark or exam (Font Awesome)
    },
    { 
      to: '/dashboard/course-progress',
      label: 'Course Progress',
      icon: 'fa-chart-bar', // Bar chart icon (Font Awesome)
    },
    { 
      to: '/dashboard/calendar',
      label: 'Calendar',
      icon: 'fa-calendar', // Calendar icon (Font Awesome)
    },
    { 
      to: '/dashboard/conversations',
      label: 'Conversations',
      icon: 'fa-comments', // Comments/message icon (Font Awesome)
    },
    { 
      to: '/dashboard/certificates',
      label: 'Certificates',
      icon: 'fa-certificate', // Ribbon or certificate icon (Font Awesome)
    },
    { 
      to: '/dashboard/bookmarks',
      label: 'Bookmarks',
      icon: 'fa-bookmark', // Bookmark icon (Font Awesome)
    },
    { 
      to: '/dashboard/help',
      label: 'Help & Support',
      icon: 'fa-circle-question', // Help icon (Font Awesome)
    },
    { 
      to: '/dashboard/account',
      label: 'Account Setting',
      icon: 'fa-user-cog', // User settings icon (Font Awesome)
    },
  ];
</script>

