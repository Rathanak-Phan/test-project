<template>
    <div class="p-6 bg-gray-100 dark:bg-gray-900 text-gray-800 dark:text-white">
      <div class="mb-8">
        <h1 class="text-2xl font-semibold">Assignments</h1>
        <p class="mt-2 text-lg">Manage your assignments: upcoming, past due, and completed.</p>
      </div>
  
      <!-- Tabs for Filtering Assignments -->
      <div class="mb-6">
        <div class="flex border-b border-gray-200 dark:border-gray-700">
          <button 
            v-for="tab in tabs" 
            :key="tab" 
            class="px-4 py-2 -mb-px text-sm font-medium" 
            :class="{
              'border-b-2 border-blue-600 text-blue-600 dark:text-blue-400 dark:border-blue-400': activeTab === tab,
              'text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200': activeTab !== tab
            }" 
            @click="activeTab = tab"
          >
            {{ tab }}
          </button>
        </div>
      </div>
  
      <!-- Assignments List -->
      <div v-if="filteredAssignments.length > 0" class="space-y-4">
        <div v-for="assignment in filteredAssignments" :key="`${assignment.courseId}-${assignment.id}`" class="bg-white dark:bg-gray-800 p-4 rounded-lg shadow flex justify-between items-center">
          <div>
            <h3 class="text-lg font-medium">{{ assignment.title }}</h3>
            <p class="text-sm text-gray-500 dark:text-gray-400">{{ assignment.description }}</p>
            <p class="text-sm text-gray-500 dark:text-gray-400">Course: {{ assignment.courseTitle }}</p>
            <p class="text-sm" :class="{
              'text-red-600 dark:text-red-400': assignment.status === 'Past Due',
              'text-yellow-600 dark:text-yellow-400': assignment.status === 'Pending' || assignment.status === 'In Progress',
              'text-green-600 dark:text-green-400': assignment.status === 'Completed' || assignment.status === 'Submitted'
            }">
              Due: {{ assignment.dueDate }} • Status: {{ assignment.status }}
            </p>
          </div>
          <div class="flex space-x-2">
            <button 
              v-if="assignment.status !== 'Completed' && assignment.status !== 'Submitted'" 
              class="bg-blue-600 text-white px-3 py-1 rounded-lg hover:bg-blue-700 transition"
              @click="submitAssignment(assignment.courseId, assignment.id)"
            >
              Submit
            </button>
            <button 
              class="bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-white px-3 py-1 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 transition"
              @click="viewAssignment(assignment.courseId, assignment.id)"
            >
              View
            </button>
          </div>
        </div>
      </div>
      <div v-else class="text-center text-gray-500 dark:text-gray-400">
        No assignments found for this category.
      </div>
    </div>
  </template>
  
  <script setup>
  import { ref, computed } from 'vue';
  import { useCourseStore } from '../../../../store/CourseEnrolled.js';
  import { useRouter } from 'vue-router';
  
  const courseStore = useCourseStore();
  const router = useRouter();
  
  const tabs = ['Upcoming', 'Past Due', 'Completed'];
  const activeTab = ref('Upcoming');
  
  // Compute assignments with course information and status
  const allAssignments = computed(() => {
    const today = new Date();
    return courseStore.enrolledCourses.flatMap(course =>
      course.assignments.map(assignment => {
        const dueDate = new Date(assignment.dueDate);
        let status = assignment.status;
        if (status !== 'Completed' && status !== 'Submitted' && dueDate < today) {
          status = 'Past Due';
        }
        return {
          ...assignment,
          courseId: course.id,
          courseTitle: course.title,
          status,
          dueDate: assignment.dueDate
        };
      })
    );
  });
  
  // Filter assignments based on active tab
  const filteredAssignments = computed(() => {
    const today = new Date();
    if (activeTab.value === 'Upcoming') {
      return allAssignments.value.filter(
        assignment => 
          (assignment.status === 'Pending' || assignment.status === 'In Progress') &&
          new Date(assignment.dueDate) >= today
      );
    } else if (activeTab.value === 'Past Due') {
      return allAssignments.value.filter(
        assignment => assignment.status === 'Past Due'
      );
    } else {
      return allAssignments.value.filter(
        assignment => 
          assignment.status === 'Completed' || assignment.status === 'Submitted'
      );
    }
  });
  
  // Methods for actions
  const submitAssignment = (courseId, assignmentId) => {
    courseStore.submitAssignment(courseId, assignmentId);
  };
  
  const viewAssignment = (courseId, assignmentId) => {
    router.push(`/courses/${courseId}/assignments/${assignmentId}`);
  };
  </script>
  
  <style scoped>
  /* Additional Tailwind or custom styles if needed */
  </style>