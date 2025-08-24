<template>
  <div class="p-6 bg-gray-100 dark:bg-gray-900 text-gray-800 dark:text-white">
    <div class="mb-8">
      <h1 class="text-2xl font-semibold">Overview</h1>
      <p class="mt-2 text-lg">Welcome to your learning dashboard. Here's a quick look at your progress and upcoming tasks.</p>
    </div>

    <!-- Progress Summary -->
    <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
      <div class="bg-white dark:bg-gray-800 p-4 rounded-lg shadow">
        <h2 class="text-lg font-medium">Courses Enrolled</h2>
        <p class="text-3xl font-bold text-blue-600 dark:text-blue-400">{{ enrolledCourses.length }}</p>
        <p class="text-sm text-gray-500 dark:text-gray-400">{{ coursesInProgress }} in progress, {{ coursesCompleted }} completed</p>
      </div>
      <div class="bg-white dark:bg-gray-800 p-4 rounded-lg shadow">
        <h2 class="text-lg font-medium">Lessons Completed</h2>
        <p class="text-3xl font-bold text-green-600 dark:text-green-400">{{ totalLessonsCompleted }}</p>
        <p class="text-sm text-gray-500 dark:text-gray-400">{{ totalLessonsProgress }}% of total lessons</p>
      </div>
      <div class="bg-white dark:bg-gray-800 p-4 rounded-lg shadow">
        <h2 class="text-lg font-medium">Upcoming Deadlines</h2>
        <p class="text-3xl font-bold text-red-600 dark:text-red-400">{{ upcomingAssignments }}</p>
        <p class="text-sm text-gray-500 dark:text-gray-400">{{ nextDeadlineText }}</p>
      </div>
    </div>

    <!-- Current Courses -->
    <div class="mb-8">
      <h2 class="text-xl font-semibold mb-4">Your Active Courses</h2>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div v-for="course in enrolledCourses" :key="course.id" class="bg-white dark:bg-gray-800 p-4 rounded-lg shadow flex items-center">
          <img :src="course.image" alt="Course image" class="w-16 h-16 rounded-lg mr-4 object-cover" />
          <div>
            <h3 class="text-lg font-medium">{{ course.title }}</h3>
            <p class="text-sm text-gray-500 dark:text-gray-400">Progress: {{ course.progress }}%</p>
            <div class="w-full bg-gray-200 rounded-full h-2.5 dark:bg-gray-700 mt-2">
              <div class="bg-blue-600 h-2.5 rounded-full" :style="{ width: course.progress + '%' }"></div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Quick Actions -->
    <div>
      <h2 class="text-xl font-semibold mb-4">Quick Actions</h2>
      <div class="flex flex-col sm:flex-row gap-4">
        <button class="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition" @click="continueLearning">Continue Learning</button>
        <button class="bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-white px-4 py-2 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 transition" @click="viewAllCourses">View All Courses</button>
        <button class="bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-white px-4 py-2 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 transition" @click="checkAssignments">Check Assignments</button>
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

// Computed properties for summary statistics
const enrolledCourses = computed(() => courseStore.enrolledCourses);

const coursesInProgress = computed(() => 
  enrolledCourses.value.filter(course => course.progress > 0 && course.progress < 100).length
);

const coursesCompleted = computed(() => 
  enrolledCourses.value.filter(course => course.progress === 100).length
);

const totalLessonsCompleted = computed(() => 
  enrolledCourses.value.reduce((total, course) => 
    total + course.lessons.filter(lesson => lesson.completed).length, 0)
);

const totalLessons = computed(() => 
  enrolledCourses.value.reduce((total, course) => total + course.lessons.length, 0)
);

const totalLessonsProgress = computed(() => 
  totalLessons.value ? Math.round((totalLessonsCompleted.value / totalLessons.value) * 100) : 0
);

const upcomingAssignments = computed(() => {
  const today = new Date();
  return enrolledCourses.value.reduce((total, course) => 
    total + course.assignments.filter(assignment => 
      new Date(assignment.dueDate) >= today && assignment.status !== 'Completed'
    ).length, 0);
});

const nextDeadlineText = computed(() => {
  const today = new Date();
  const upcoming = enrolledCourses.value
    .flatMap(course => course.assignments)
    .filter(assignment => new Date(assignment.dueDate) >= today && assignment.status !== 'Completed')
    .sort((a, b) => new Date(a.dueDate) - new Date(b.dueDate))[0];
  return upcoming ? `Next due on ${upcoming.dueDate}` : 'No upcoming deadlines';
});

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

const checkAssignments = () => {
  router.push('/assignments');
};
</script>

<style scoped>
/* Additional Tailwind or custom styles if needed */
</style>