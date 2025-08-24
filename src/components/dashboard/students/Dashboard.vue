<template>
  <div class="flex h-screen bg-gray-100 dark:bg-gray-900">
    <!-- Sidebar -->
    <div class="w-64 bg-white dark:bg-gray-800 shadow-md">
      <Sidebar :user="user" :isStudent="true" />
    </div>
    <!-- Main content -->
    <div class="flex-1 overflow-auto">
      <Header />
      <main class="p-6">
        <RouterView />
      </main>
    </div>
  </div>
</template>

<script setup>
// import MainContent from './components/MainContent.vue';
import Sidebar from "./student_layout/Sidebar.vue";
import Header from "./student_layout/Header.vue";
</script>
