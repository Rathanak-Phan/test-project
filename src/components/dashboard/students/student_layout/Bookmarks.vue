<template>
    <div class="p-6 bg-gray-100 dark:bg-gray-900 text-gray-800 dark:text-white">
      <div class="mb-8">
        <h1 class="text-2xl font-semibold">Bookmarks</h1>
        <p class="mt-2 text-lg">View and manage your bookmarked courses, lessons, and materials.</p>
      </div>
  
      <!-- Bookmarks Summary -->
      <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div class="bg-white dark:bg-gray-800 p-4 rounded-lg shadow">
          <h2 class="text-lg font-medium">Bookmarked Courses</h2>
          <p class="text-3xl font-bold text-blue-600 dark:text-blue-400">{{ bookmarkedCourses.length }}</p>
          <p class="text-sm text-gray-500 dark:text-gray-400">{{ bookmarkedCourses.length }} courses saved</p>
        </div>
        <div class="bg-white dark:bg-gray-800 p-4 rounded-lg shadow">
          <h2 class="text-lg font-medium">Bookmarked Lessons</h2>
          <p class="text-3xl font-bold text-green-600 dark:text-green-400">{{ bookmarkedLessons.length }}</p>
          <p class="text-sm text-gray-500 dark:text-gray-400">{{ bookmarkedLessons.length }} lessons saved</p>
        </div>
        <div class="bg-white dark:bg-gray-800 p-4 rounded-lg shadow">
          <h2 class="text-lg font-medium">Bookmarked Materials</h2>
          <p class="text-3xl font-bold text-red-600 dark:text-red-400">{{ bookmarkedMaterials.length }}</p>
          <p class="text-sm text-gray-500 dark:text-gray-400">{{ bookmarkedMaterials.length }} materials saved</p>
        </div>
      </div>
  
      <!-- Bookmarked Items -->
      <div class="mb-8">
        <h2 class="text-xl font-semibold mb-4">Your Bookmarks</h2>
        <div v-if="hasBookmarks" class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <!-- Bookmarked Courses -->
          <div v-for="course in bookmarkedCourses" :key="'course-' + course.id" class="bg-white dark:bg-gray-800 p-4 rounded-lg shadow flex items-center">
            <img :src="course.image" alt="Course image" class="w-16 h-16 rounded-lg mr-4 object-cover" />
            <div class="flex-1">
              <h3 class="text-lg font-medium">{{ course.title }}</h3>
              <p class="text-sm text-gray-500 dark:text-gray-400">Course | Progress: {{ course.progress }}%</p>
            </div>
            <button class="text-red-600 dark:text-red-400 hover:text-red-700 dark:hover:text-red-300" @click="removeBookmark('course', course.id)">
              <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path d="M6 2a2 2 0 00-2 2v12l6-3 6 3V4a2 2 0 00-2-2H6z"/></svg>
            </button>
          </div>
          <!-- Bookmarked Lessons -->
          <div v-for="lesson in bookmarkedLessons" :key="'lesson-' + lesson.courseId + '-' + lesson.id" class="bg-white dark:bg-gray-800 p-4 rounded-lg shadow flex items-center">
            <div class="w-16 h-16 rounded-lg mr-4 bg-gray-200 dark:bg-gray-700 flex items-center justify-center">
              <svg class="w-8 h-8 text-gray-500 dark:text-gray-400" fill="currentColor" viewBox="0 0 20 20"><path d="M4 4a2 2 0 012-2h8a2 2 0 012 2v12l-6-3-6 3V4z"/></svg>
            </div>
            <div class="flex-1">
              <h3 class="text-lg font-medium">{{ lesson.title }}</h3>
              <p class="text-sm text-gray-500 dark:text-gray-400">Lesson | Course: {{ getCourseTitle(lesson.courseId) }}</p>
            </div>
            <button class="text-red-600 dark:text-red-400 hover:text-red-700 dark:hover:text-red-300" @click="removeBookmark('lesson', lesson.courseId, lesson.id)">
              <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path d="M6 2a2 2 0 00-2 2v12l6-3 6 3V4a2 2 0 00-2-2H6z"/></svg>
            </button>
          </div>
          <!-- Bookmarked Materials -->
          <div v-for="material in bookmarkedMaterials" :key="'material-' + material.courseId + '-' + material.id" class="bg-white dark:bg-gray-800 p-4 rounded-lg shadow flex items-center">
            <div class="w-16 h-16 rounded-lg mr-4 bg-gray-200 dark:bg-gray-700 flex items-center justify-center">
              <svg class="w-8 h-8 text-gray-500 dark:text-gray-400" fill="currentColor" viewBox="0 0 20 20"><path d="M4 3a2 2 0 012-2h8a2 2 0 012 2v14l-6-3-6 3V3z"/></svg>
            </div>
            <div class="flex-1">
              <h3 class="text-lg font-medium">{{ material.title }}</h3>
              <p class="text-sm text-gray-500 dark:text-gray-400">Material | Course: {{ getCourseTitle(material.courseId) }}</p>
            </div>
            <button class="text-red-600 dark:text-red-400 hover:text-red-700 dark:hover:text-red-300" @click="removeBookmark('material', material.courseId, material.id)">
              <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path d="M6 2a2 2 0 00-2 2v12l6-3 6 3V4a2 2 0 00-2-2H6z"/></svg>
            </button>
          </div>
        </div>
        <div v-else class="bg-white dark:bg-gray-800 p-4 rounded-lg shadow">
          <p class="text-gray-500 dark:text-gray-400">No bookmarks yet. Bookmark courses, lessons, or materials to see them here!</p>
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
  
  // Add bookmark field to course store data (assuming store is modified to support bookmarks)
  const enrolledCourses = computed(() => courseStore.enrolledCourses);
  
  // Computed properties for bookmarked items
  const bookmarkedCourses = computed(() => 
    enrolledCourses.value.filter(course => course.bookmarked)
  );
  
  const bookmarkedLessons = computed(() => 
    enrolledCourses.value
      .flatMap(course => 
        course.lessons
          .filter(lesson => lesson.bookmarked)
          .map(lesson => ({ ...lesson, courseId: course.id }))
      )
  );
  
  const bookmarkedMaterials = computed(() => 
    enrolledCourses.value
      .flatMap(course => 
        course.materials
          .filter(material => material.bookmarked)
          .map(material => ({ ...material, courseId: course.id }))
      )
  );
  
  const hasBookmarks = computed(() => 
    bookmarkedCourses.value.length > 0 || 
    bookmarkedLessons.value.length > 0 || 
    bookmarkedMaterials.value.length > 0
  );
  
  // Get course title by ID
  const getCourseTitle = (courseId) => {
    const course = enrolledCourses.value.find(c => c.id === courseId);
    return course ? course.title : 'Unknown Course';
  };
  
  // Remove bookmark
  const removeBookmark = (type, courseId, itemId = null) => {
    const course = enrolledCourses.value.find(c => c.id === courseId);
    if (!course) return;
  
    if (type === 'course') {
      course.bookmarked = false;
    } else if (type === 'lesson') {
      const lesson = course.lessons.find(l => l.id === itemId);
      if (lesson) lesson.bookmarked = false;
    } else if (type === 'material') {
      const material = course.materials.find(m => m.id === itemId);
      if (material) material.bookmarked = false;
    }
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
  </script>
  
  <style scoped>
  /* Additional Tailwind or custom styles if needed */
  </style>