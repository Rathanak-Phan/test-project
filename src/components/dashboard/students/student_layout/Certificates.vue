<template>
    <div class="p-6 bg-gray-100 dark:bg-gray-900 text-gray-800 dark:text-white">
      <div class="mb-8">
        <h1 class="text-2xl font-semibold">Certificates</h1>
        <p class="mt-2 text-lg">View and manage your earned certificates from completed courses.</p>
      </div>
  
      <!-- Certificates Summary -->
      <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div class="bg-white dark:bg-gray-800 p-4 rounded-lg shadow">
          <h2 class="text-lg font-medium">Total Certificates</h2>
          <p class="text-3xl font-bold text-blue-600 dark:text-blue-400">{{ completedCourses.length }}</p>
          <p class="text-sm text-gray-500 dark:text-gray-400">{{ completedCourses.length }} courses completed</p>
        </div>
        <div class="bg-white dark:bg-gray-800 p-4 rounded-lg shadow">
          <h2 class="text-lg font-medium">Courses in Progress</h2>
          <p class="text-3xl font-bold text-green-600 dark:text-green-400">{{ coursesInProgress }}</p>
          <p class="text-sm text-gray-500 dark:text-gray-400">{{ coursesInProgress }} courses not yet completed</p>
        </div>
        <div class="bg-white dark:bg-gray-800 p-4 rounded-lg shadow">
          <h2 class="text-lg font-medium">Total Courses Enrolled</h2>
          <p class="text-3xl font-bold text-red-600 dark:text-red-400">{{ enrolledCourses.length }}</p>
          <p class="text-sm text-gray-500 dark:text-gray-400">{{ enrolledCourses.length }} courses enrolled</p>
        </div>
      </div>
  
      <!-- Certificates List -->
      <div class="mb-8">
        <h2 class="text-xl font-semibold mb-4">Your Certificates</h2>
        <div v-if="completedCourses.length > 0" class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div v-for="course in completedCourses" :key="course.id" class="bg-white dark:bg-gray-800 p-4 rounded-lg shadow flex items-center">
            <img :src="course.image" alt="Course image" class="w-16 h-16 rounded-lg mr-4 object-cover" />
            <div>
              <h3 class="text-lg font-medium">{{ course.title }}</h3>
              <p class="text-sm text-gray-500 dark:text-gray-400">Completed: {{ formatDate(course.completionDate) }}</p>
              <button class="mt-2 bg-blue-600 text-white px-3 py-1 rounded-lg hover:bg-blue-700 transition text-sm" @click="downloadCertificate(course.id)">Download Certificate</button>
            </div>
          </div>
        </div>
        <div v-else class="bg-white dark:bg-gray-800 p-4 rounded-lg shadow">
          <p class="text-gray-500 dark:text-gray-400">No certificates earned yet. Complete a course to earn your first certificate!</p>
        </div>
      </div>
  
      <!-- Quick Actions -->
      <div>
        <h2 class="text-xl font-semibold mb-4">Quick Actions</h2>
        <div class="flex flex-col sm:flex-row gap-4">
          <button class="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition" @click="continueLearning">Continue Learning</button>
          <button class="bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-white px-4 py-2 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 transition" @click="viewAllCourses">View All Courses</button>
        </div>
      </div>
    </div>
  </template>
  
  <script setup>
  import { computed } from 'vue';
  import { useCourseStore } from '../../../../store/CourseEnrolled.js';
  import { useRouter } from 'vue-router';
  
  const courseStore = useCourseStore();
  const router = useRouter();
  
  // Computed properties for certificate statistics
  const enrolledCourses = computed(() => courseStore.enrolledCourses);
  
  const completedCourses = computed(() => 
    enrolledCourses.value
      .filter(course => course.progress === 100)
      .map(course => ({
        ...course,
        completionDate: course.assignments
          .filter(a => a.status === 'Completed')
          .sort((a, b) => new Date(b.dueDate) - new Date(a.dueDate))[0]?.dueDate || new Date().toISOString(),
        // Dynamically generate image URL based on course title or ID
        image: course.image || `https://via.placeholder.com/150x150/4B5EAA/FFFFFF?text=${encodeURIComponent(course.title.slice(0, 20))}`
      }))
  );
  
  const coursesInProgress = computed(() => 
    enrolledCourses.value.filter(course => course.progress > 0 && course.progress < 100).length
  );
  
  // Format date for display
  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };
  
  // Methods for quick actions
  const continueLearning = () => {
    const inProgressCourse = enrolledCourses.value.find(course => course.progress > 0 && course.progress < 100);
    if (inProgressCourse) {
      router.push(`/courses/${inProgressCourse.id}`);
    }
  };
  
  const viewAllCourses = () => {
    router.push('/courses');
  };
  
  const downloadCertificate = (courseId) => {
    const course = completedCourses.value.find(c => c.id === courseId);
    if (course) {
      alert(`Downloading certificate for ${course.title}`);
      // Example: window.open(`/api/certificates/${courseId}`, '_blank');
    }
  };
  </script>
  
  
  <style scoped>
  /* Additional Tailwind or custom styles if needed */
  </style>