<template>
  <div class="container mx-auto px-4 py-8">
    <h2 class="text-2xl font-bold text-center my-14 dark:text-white">
      Why You Choose "E-edu" Education Platform
    </h2>
    
    <div class="bg-gray-50 dark:bg-gray-800 rounded-xl shadow-md p-8 grid grid-cols-1 md:grid-cols-3 gap-6">
      <StatItem 
        number="10K+" 
        text="Total Courses" 
      />
      <StatItem 
        number="50+" 
        text="Expert Instructors" 
      />
      <StatItem 
        number="1K+" 
        text="Happy Students" 
      />
    </div>
  </div>
</template>

<script setup>
import StatItem from './StatItem.vue'
</script>