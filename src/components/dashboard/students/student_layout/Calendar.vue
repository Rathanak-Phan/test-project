<template>
  <div class="min-h-screen bg-gradient-to-br from-blue-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 p-8">
    <!-- Header -->
    <header class="mb-10">
      <h1 class="text-3xl font-bold text-gray-900 dark:text-white">Learning Calendar</h1>
      <p class="mt-2 text-lg text-gray-600 dark:text-gray-300">Stay on track with your course deadlines and schedules.</p>
    </header>

    <!-- Calendar Controls -->
    <div class="flex flex-col sm:flex-row justify-between items-center mb-8 gap-4">
      <div class="flex space-x-4">
        <button 
          class="px-4 py-2 bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-white rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 transition"
          @click="prevMonth"
        >
          Previous
        </button>
        <h2 class="text-xl font-semibold text-gray-900 dark:text-white">{{ currentMonth }} {{ currentYear }}</h2>
        <button 
          class="px-4 py-2 bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-white rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 transition"
          @click="nextMonth"
        >
          Next
        </button>
      </div>
      <select 
        v-model="viewMode" 
        class="px-4 py-2 rounded-lg bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 text-gray-900 dark:text-white focus:outline-none"
      >
        <option value="month">Month</option>
        <option value="week">Week</option>
      </select>
    </div>

    <!-- Calendar: Month View -->
    <div v-if="viewMode === 'month'" class="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
      <div class="grid grid-cols-7 gap-2 text-center text-gray-600 dark:text-gray-300 font-medium mb-4">
        <div v-for="day in ['Sun','Mon','Tue','Wed','Thu','Fri','Sat']" :key="day">{{ day }}</div>
      </div>
      <div class="grid grid-cols-7 gap-2">
        <!-- Empty cells before first day -->
        <div v-for="n in firstDayOfMonth" :key="'empty-'+n" class="h-24"></div>
        <!-- Days -->
        <div 
          v-for="day in daysInMonth" 
          :key="day" 
          class="h-24 p-2 rounded-lg border border-gray-200 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-600 transition relative"
          :class="{ 'bg-blue-100 dark:bg-blue-900': isToday(day) }"
        >
          <span class="text-sm font-medium text-gray-900 dark:text-white">{{ day }}</span>
          <!-- Events -->
          <div v-if="getEventsForDay(day).length" class="mt-1 space-y-1">
            <div 
              v-for="event in getEventsForDay(day)" 
              :key="event.id" 
              class="text-xs p-1 rounded bg-blue-600 text-white truncate cursor-pointer"
              @click="viewEvent(event)"
            >
              {{ event.title }} ({{ event.courseTitle }})
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Calendar: Week View -->
    <div v-else class="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
      <div class="grid grid-cols-8 gap-2">
        <div class="col-span-1"></div>
        <div v-for="date in weekDates" :key="date" class="text-center text-sm font-medium text-gray-600 dark:text-gray-300">
          {{ formatDate(date, 'ddd, MMM D') }}
        </div>
      </div>
      <div class="mt-4 space-y-2">
        <div v-for="hour in hours" :key="hour" class="grid grid-cols-8 gap-2">
          <div class="col-span-1 text-sm text-gray-600 dark:text-gray-300">{{ hour }}</div>
          <div v-for="date in weekDates" :key="date+hour" class="h-12 border border-gray-200 dark:border-gray-700 relative">
            <div 
              v-for="event in getEventsForDay(date.getDate()).filter(e => isEventInHour(e, date, hour))"
              :key="event.id"
              class="absolute top-0 left-0 right-0 bg-blue-600 text-white text-xs p-1 rounded truncate cursor-pointer"
              @click="viewEvent(event)"
            >
              {{ event.title }} ({{ event.courseTitle }})
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Event Modal -->
    <div 
      v-if="selectedEvent" 
      class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
      @click.self="selectedEvent = null"
    >
      <div class="bg-white dark:bg-gray-800 rounded-lg p-6 w-full max-w-md">
        <h3 class="text-lg font-semibold text-gray-900 dark:text-white">{{ selectedEvent.title }}</h3>
        <p class="text-sm text-gray-600 dark:text-gray-300 mt-2">Course: {{ selectedEvent.courseTitle }}</p>
        <p class="text-sm text-gray-600 dark:text-gray-300">Due: {{ selectedEvent.dueDate }}</p>
        <p class="text-sm text-gray-600 dark:text-gray-300">Type: {{ selectedEvent.type }}</p>
        <div class="mt-4 flex space-x-2">
          <button 
            class="flex-1 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
            @click="viewEventDetails(selectedEvent)"
          >
            View Details
          </button>
          <button 
            class="flex-1 bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-white px-4 py-2 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 transition"
            @click="selectedEvent = null"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from "vue";
import { useCourseStore } from "../../../../store/CourseEnrolled.js";
import { useRouter } from "vue-router";

const courseStore = useCourseStore();
const router = useRouter();

const viewMode = ref("month");
const currentDate = ref(new Date());
const selectedEvent = ref(null);

const currentMonth = computed(() =>
  currentDate.value.toLocaleString("default", { month: "long" })
);
const currentYear = computed(() => currentDate.value.getFullYear());
const daysInMonth = computed(() => {
  const year = currentDate.value.getFullYear();
  const month = currentDate.value.getMonth();
  return new Date(year, month + 1, 0).getDate();
});
const firstDayOfMonth = computed(() => {
  const year = currentDate.value.getFullYear();
  const month = currentDate.value.getMonth();
  return new Date(year, month, 1).getDay();
});
const weekDates = computed(() => {
  const startOfWeek = new Date(currentDate.value);
  startOfWeek.setDate(startOfWeek.getDate() - startOfWeek.getDay());
  return Array.from({ length: 7 }, (_, i) => {
    const date = new Date(startOfWeek);
    date.setDate(date.getDate() + i);
    return date;
  });
});
const hours = computed(() =>
  Array.from({ length: 24 }, (_, i) => `${i.toString().padStart(2, "0")}:00`)
);

// Calendar navigation
const prevMonth = () => {
  currentDate.value = new Date(
    currentDate.value.getFullYear(),
    currentDate.value.getMonth() - 1,
    1
  );
};
const nextMonth = () => {
  currentDate.value = new Date(
    currentDate.value.getFullYear(),
    currentDate.value.getMonth() + 1,
    1
  );
};

// Today check
const isToday = (day) => {
  const today = new Date();
  return (
    day === today.getDate() &&
    currentDate.value.getMonth() === today.getMonth() &&
    currentDate.value.getFullYear() === today.getFullYear()
  );
};

// Date format
const formatDate = (date, format) => {
  if (format === "ddd, MMM D") {
    return date.toLocaleDateString("en-US", {
      weekday: "short",
      month: "short",
      day: "numeric",
    });
  }
  return date.toLocaleDateString();
};

// All events (safe mapping)
const allEvents = computed(() => {
  return courseStore.enrolledCourses.flatMap((course) => [
    ...(course.assignments || []).map((assignment) => ({
      id: assignment.id,
      title: assignment.title,
      courseId: course.id,
      courseTitle: course.title,
      dueDate: assignment.dueDate,
      type: "Assignment",
      status: assignment.status,
    })),
    ...(course.quizzes || []).map((quiz) => ({
      id: quiz.id,
      title: quiz.title,
      courseId: course.id,
      courseTitle: course.title,
      dueDate: quiz.dueDate || "2025-12-31", // fallback
      type: "Quiz",
      status: quiz.status,
    })),
  ]).filter((event) => event.dueDate);
});

// Events for a day
const getEventsForDay = (day) => {
  const year = currentDate.value.getFullYear();
  const month = currentDate.value.getMonth();
  const dateStr = `${year}-${(month + 1)
    .toString()
    .padStart(2, "0")}-${day.toString().padStart(2, "0")}`;
  return allEvents.value.filter((event) => event.dueDate === dateStr);
};

// Event hour check
const isEventInHour = (event, date, hour) => {
  const eventDate = new Date(event.dueDate);
  return (
    eventDate.getDate() === date.getDate() &&
    eventDate.getMonth() === date.getMonth() &&
    eventDate.getFullYear() === date.getFullYear() &&
    eventDate.getHours() === parseInt(hour.split(":")[0])
  );
};

// Event actions
const viewEvent = (event) => {
  selectedEvent.value = event;
};
const viewEventDetails = (event) => {
  if (event.type === "Assignment") {
    router.push(`/courses/${event.courseId}/assignments/${event.id}`);
  } else {
    router.push(`/courses/${event.courseId}/quizzes/${event.id}`);
  }
  selectedEvent.value = null;
};
</script>

<style scoped>
/* Extra styles if needed */
</style>
