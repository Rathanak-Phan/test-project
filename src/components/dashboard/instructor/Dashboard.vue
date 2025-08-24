<template>
  <div class="flex h-screen bg-gray-100 dark:bg-gray-900">
    <!-- Sidebar -->
    <div class="w-64 bg-white dark:bg-gray-800 shadow-md">
      <InstructorSidebar />
    </div>
    <!-- Main content -->
    <div class="flex-1 overflow-auto">
      <main class="p-6">
        <RouterView />
      </main>
    </div>
  </div>
</template>

<script setup>
import InstructorSidebar from "../instructor/instructor_layout/InstructorSidebar.vue";
</script>
