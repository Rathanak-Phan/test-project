<template>
  <div class="w-64 bg-white dark:bg-gray-800 shadow-md min-h-screen">
    <div class="p-4 border-b border-gray-200 dark:border-gray-700">
      <h2 class="text-xl font-semibold text-gray-800 dark:text-white">Instructor Dashboard</h2>
    </div>
    <nav class="p-4">
      <ul class="space-y-1">
        <li v-for="item in menuItems" :key="item.to">
          <router-link
            :to="item.to"
            active-class="active-link"
            class="w-full block text-left px-3 py-2 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-700"
          >
            <div class="flex items-center justify-start">
              <i :class="['fa-solid w-5 h-5 mr-2', item.icon]"></i>
              {{ item.label }}
            </div>
          </router-link>
        </li>
      </ul>
    </nav>
  </div>
</template>

<script setup>
const menuItems = [
  {
    to: '/instructor',
    label: 'Overview',
    icon: 'fa-eye',   // eye/dashboard icon
  },
  {
    to: '/instructor/students',
    label: 'Students',
    icon: 'fa-users', // user/group icon
  },
  {
    to: '/instructor/courses',
    label: 'My Courses',
    icon: 'fa-book', // book icon
  },
  {
    to: '/instructor/assignments',
    label: 'Assignments & Quizzes',
    icon: 'fa-clipboard-list', // clipboard icon
  },
  {
    to: '/instructor/analytics',
    label: 'Analytics & Reports',
    icon: 'fa-chart-bar', // bar chart icon
  },
  {
    to: '/instructor/certificates',
    label: 'Certificates',
    icon: 'fa-certificate', // certificate/award icon
  },
  {
    to: '/instructor/settings',
    label: 'Settings',
    icon: 'fa-cog', // settings gear icon
  },
  {
    to: '/instructor/helps',
    label: 'Help Center',
    icon: 'fa-circle-question', // help icon
  },
  {
    to: '/',
    label: 'Logout',
    icon: 'fa-right-from-bracket', // logout icon
  },
];
</script>

