<template>
  <div class="min-h-screen bg-gray-50 dark:bg-gray-900">
    <!-- Header Section -->
    <div class="bg-white dark:bg-gray-800 shadow-sm border-b dark:border-gray-700">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex justify-between items-center py-6">
          <div>
            <h1 class="text-3xl font-bold text-gray-900 dark:text-white">Assignments & Quizzes</h1>
            <p class="text-gray-600 dark:text-gray-300 mt-1">Manage and grade student submissions</p>
          </div>
          <button
            @click="showCreateModal = true"
            class="bg-blue-600 dark:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 dark:hover:bg-blue-800 transition-colors flex items-center"
          >
            <svg
              class="w-5 h-5 mr-2"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M12 4v16m8-8H4"
              ></path>
            </svg>
            Create New
          </button>
        </div>
      </div>
    </div>

    <!-- Navigation Tabs -->
    <div class="bg-white dark:bg-gray-800 border-b dark:border-gray-700">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <nav class="flex space-x-8">
          <button
            v-for="tab in tabs"
            :key="tab.id"
            @click="activeTab = tab.id"
            :class="[
              'py-4 px-1 border-b-2 font-medium text-sm transition-colors',
              activeTab === tab.id
                ? 'border-blue-500 text-blue-600 dark:text-blue-400 dark:border-blue-400'
                : 'border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300 hover:border-gray-300 dark:hover:border-gray-600',
            ]"
          >
            {{ tab.name }}
          </button>
        </nav>
      </div>
    </div>

    <!-- Content Area -->
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <!-- Assignments Tab -->
      <div v-if="activeTab === 'assignments'" class="space-y-6">
        <div class="flex justify-between items-center">
          <h2 class="text-2xl font-bold text-gray-900 dark:text-white">
            All Assignments ({{ filteredAssignments.length }})
          </h2>
          <div class="flex space-x-4">
            <select
              v-model="filterCourse"
              class="border border-gray-300 dark:border-gray-600 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
            >
              <option value="">All Courses</option>
              <option
                v-for="course in courses"
                :key="course.id"
                :value="course.title"
              >
                {{ course.title }}
              </option>
            </select>
            <select
              v-model="filterStatus"
              class="border border-gray-300 dark:border-gray-600 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
            >
              <option value="">All Statuses</option>
              <option value="draft">Draft</option>
              <option value="published">Published</option>
              <option value="closed">Closed</option>
            </select>
            <input
              v-model="searchTerm"
              type="text"
              placeholder="Search assignments..."
              class="border border-gray-300 dark:border-gray-600 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
            />
          </div>
        </div>

        <!-- Assignments Table -->
        <div class="bg-white dark:bg-gray-800 rounded-lg shadow overflow-hidden border dark:border-gray-700">
          <table class="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
            <thead class="bg-gray-50 dark:bg-gray-700">
              <tr>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  Title
                </th>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  Course
                </th>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  Due Date
                </th>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  Submissions
                </th>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  Status
                </th>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody class="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
              <tr v-for="assignment in filteredAssignments" :key="assignment.id">
                <td class="px-6 py-4 whitespace-nowrap">
                  <div class="text-sm font-medium text-gray-900 dark:text-white">
                    {{ assignment.title }}
                  </div>
                </td>
                <td class="px-6 py-4 whitespace-nowrap">
                  <div class="text-sm text-gray-500 dark:text-gray-400">
                    {{ assignment.course }}
                  </div>
                </td>
                <td class="px-6 py-4 whitespace-nowrap">
                  <div class="text-sm text-gray-500 dark:text-gray-400">
                    {{ formatDate(assignment.dueDate) }}
                  </div>
                </td>
                <td class="px-6 py-4 whitespace-nowrap">
                  <div class="text-sm text-gray-500 dark:text-gray-400">
                    {{ assignment.submissions }} / {{ assignment.totalStudents }}
                  </div>
                </td>
                <td class="px-6 py-4 whitespace-nowrap">
                  <span
                    class="capitalize px-2 py-1 rounded-full text-xs"
                    :class="{
                      'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200':
                        assignment.status === 'published',
                      'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200': assignment.status === 'draft',
                      'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200': assignment.status === 'closed',
                    }"
                  >
                    {{ assignment.status }}
                  </span>
                </td>
                <td class="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                  <button class="text-blue-600 dark:text-blue-400 hover:text-blue-900 dark:hover:text-blue-300 mr-4">
                    View
                  </button>
                  <button class="text-red-600 dark:text-red-400 hover:text-red-900 dark:hover:text-red-300">
                    Delete
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <!-- Quizzes Tab -->
      <div v-if="activeTab === 'quizzes'" class="space-y-6">
        <div class="flex justify-between items-center">
          <h2 class="text-2xl font-bold text-gray-900 dark:text-white">
            All Quizzes ({{ filteredQuizzes.length }})
          </h2>
          <div class="flex space-x-4">
            <select
              v-model="filterCourse"
              class="border border-gray-300 dark:border-gray-600 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
            >
              <option value="">All Courses</option>
              <option
                v-for="course in courses"
                :key="course.id"
                :value="course.title"
              >
                {{ course.title }}
              </option>
            </select>
            <select
              v-model="filterStatus"
              class="border border-gray-300 dark:border-gray-600 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
            >
              <option value="">All Statuses</option>
              <option value="draft">Draft</option>
              <option value="published">Published</option>
              <option value="closed">Closed</option>
            </select>
            <input
              v-model="searchTerm"
              type="text"
              placeholder="Search quizzes..."
              class="border border-gray-300 dark:border-gray-600 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
            />
          </div>
        </div>

        <!-- Quizzes Grid -->
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div
            v-for="quiz in filteredQuizzes"
            :key="quiz.id"
            class="bg-white dark:bg-gray-800 rounded-lg shadow-md hover:shadow-lg transition-shadow border dark:border-gray-700"
          >
            <div
              class="aspect-video bg-gradient-to-r from-purple-500 to-pink-600 rounded-t-lg relative"
            >
              <div class="absolute top-4 left-4">
                <span
                  class="bg-white dark:bg-gray-800 bg-opacity-90 dark:bg-opacity-90 text-gray-800 dark:text-white px-2 py-1 rounded text-sm font-medium"
                >
                  {{ quiz.course }}
                </span>
              </div>
              <div class="absolute bottom-4 left-4 text-white">
                <h3 class="text-lg font-bold">{{ quiz.title }}</h3>
              </div>
            </div>
            <div class="p-6">
              <p class="text-gray-600 dark:text-gray-300 text-sm mb-4">{{ quiz.description }}</p>
              <div
                class="flex justify-between items-center text-sm text-gray-500 dark:text-gray-400 mb-4"
              >
                <span>{{ quiz.questions }} questions</span>
                <span>{{ quiz.timeLimit }} mins</span>
                <span
                  class="capitalize px-2 py-1 rounded-full text-xs"
                  :class="{
                    'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200':
                      quiz.status === 'published',
                    'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200': quiz.status === 'draft',
                    'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200': quiz.status === 'closed',
                  }"
                >
                  {{ quiz.status }}
                </span>
              </div>
              <div class="flex space-x-2">
                <button
                  class="flex-1 bg-blue-600 dark:bg-blue-700 text-white py-2 px-4 rounded-lg hover:bg-blue-700 dark:hover:bg-blue-800 transition-colors text-sm"
                >
                  Edit Quiz
                </button>
                <button
                  class="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                >
                  <svg
                    class="w-4 h-4 text-gray-700 dark:text-gray-300"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z"
                    ></path>
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Create Assignment/Quiz Modal -->
    <div
      v-if="showCreateModal"
      class="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50"
    >
      <div
        class="relative top-20 mx-auto p-5 border w-96 shadow-lg rounded-md bg-white dark:bg-gray-800"
      >
        <div class="mt-3">
          <h3 class="text-lg font-medium text-gray-900 dark:text-white mb-4">
            Create New {{ activeTab === 'assignments' ? 'Assignment' : 'Quiz' }}
          </h3>
          <form @submit.prevent="createItem" class="space-y-4">
            <div>
              <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1"
                >Title</label
              >
              <input
                v-model="newItem.title"
                type="text"
                required
                class="w-full border border-gray-300 dark:border-gray-600 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
                :placeholder="`Enter ${activeTab === 'assignments' ? 'assignment' : 'quiz'} title`"
              />
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1"
                >Description</label
              >
              <textarea
                v-model="newItem.description"
                rows="3"
                class="w-full border border-gray-300 dark:border-gray-600 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
                :placeholder="`Enter ${activeTab === 'assignments' ? 'assignment' : 'quiz'} description`"
              ></textarea>
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1"
                >Course</label
              >
              <select
                v-model="newItem.course"
                required
                class="w-full border border-gray-300 dark:border-gray-600 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
              >
                <option value="">Select a course</option>
                <option
                  v-for="course in courses"
                  :key="course.id"
                  :value="course.title"
                >
                  {{ course.title }}
                </option>
              </select>
            </div>
            <div v-if="activeTab === 'assignments'">
              <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1"
                >Due Date</label
              >
              <input
                v-model="newItem.dueDate"
                type="datetime-local"
                required
                class="w-full border border-gray-300 dark:border-gray-600 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
              />
            </div>
            <div v-if="activeTab === 'quizzes'">
              <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1"
                >Time Limit (minutes)</label
              >
              <input
                v-model="newItem.timeLimit"
                type="number"
                min="1"
                required
                class="w-full border border-gray-300 dark:border-gray-600 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
                placeholder="Enter time limit in minutes"
              />
            </div>
            <div class="flex justify-end space-x-3 pt-4">
              <button
                type="button"
                @click="showCreateModal = false"
                class="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                class="px-4 py-2 bg-blue-600 dark:bg-blue-700 text-white rounded-lg hover:bg-blue-700 dark:hover:bg-blue-800 transition-colors"
              >
                Create {{ activeTab === 'assignments' ? 'Assignment' : 'Quiz' }}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, reactive } from "vue";

// Reactive data
const activeTab = ref("assignments");
const showCreateModal = ref(false);
const searchTerm = ref("");
const filterCourse = ref("");
const filterStatus = ref("");

// Tabs configuration
const tabs = [
  { id: "assignments", name: "Assignments" },
  { id: "quizzes", name: "Quizzes" },
];

// Sample data - would normally come from API
const courses = ref([
  {
    id: 1,
    title: "Introduction to Web Development",
    students: 245,
  },
  {
    id: 2,
    title: "Advanced React Concepts",
    students: 189,
  },
  {
    id: 3,
    title: "Digital Marketing Fundamentals",
    students: 156,
  },
  {
    id: 4,
    title: "Data Science with Python",
    students: 98,
  },
]);

const assignments = ref([
  {
    id: 1,
    title: "HTML/CSS Portfolio Project",
    description: "Create a portfolio website using HTML and CSS",
    course: "Introduction to Web Development",
    dueDate: "2023-06-15T23:59",
    submissions: 120,
    totalStudents: 245,
    status: "published",
  },
  {
    id: 2,
    title: "React Component Library",
    description: "Build a reusable component library in React",
    course: "Advanced React Concepts",
    dueDate: "2023-06-20T23:59",
    submissions: 85,
    totalStudents: 189,
    status: "published",
  },
  {
    id: 3,
    title: "Marketing Campaign Analysis",
    description: "Analyze a real-world marketing campaign",
    course: "Digital Marketing Fundamentals",
    dueDate: "2023-07-01T23:59",
    submissions: 0,
    totalStudents: 156,
    status: "draft",
  },
]);

const quizzes = ref([
  {
    id: 1,
    title: "JavaScript Fundamentals Quiz",
    description: "Test your knowledge of JavaScript basics",
    course: "Introduction to Web Development",
    questions: 20,
    timeLimit: 30,
    status: "published",
  },
  {
    id: 2,
    title: "React Hooks Quiz",
    description: "Quiz on React hooks and their usage",
    course: "Advanced React Concepts",
    questions: 15,
    timeLimit: 20,
    status: "published",
  },
  {
    id: 3,
    title: "SEO Basics Quiz",
    description: "Test your SEO knowledge",
    course: "Digital Marketing Fundamentals",
    questions: 10,
    timeLimit: 15,
    status: "draft",
  },
]);

// Form data
const newItem = reactive({
  title: "",
  description: "",
  course: "",
  dueDate: "",
  timeLimit: 30,
});

// Computed properties
const filteredAssignments = computed(() => {
  let filtered = assignments.value;

  if (searchTerm.value) {
    filtered = filtered.filter(
      (assignment) =>
        assignment.title.toLowerCase().includes(searchTerm.value.toLowerCase()) ||
        assignment.description
          .toLowerCase()
          .includes(searchTerm.value.toLowerCase())
    );
  }

  if (filterCourse.value) {
    filtered = filtered.filter(
      (assignment) => assignment.course === filterCourse.value
    );
  }

  if (filterStatus.value) {
    filtered = filtered.filter(
      (assignment) => assignment.status === filterStatus.value
    );
  }

  return filtered;
});

const filteredQuizzes = computed(() => {
  let filtered = quizzes.value;

  if (searchTerm.value) {
    filtered = filtered.filter(
      (quiz) =>
        quiz.title.toLowerCase().includes(searchTerm.value.toLowerCase()) ||
        quiz.description
          .toLowerCase()
          .includes(searchTerm.value.toLowerCase())
    );
  }

  if (filterCourse.value) {
    filtered = filtered.filter(
      (quiz) => quiz.course === filterCourse.value
    );
  }

  if (filterStatus.value) {
    filtered = filtered.filter(
      (quiz) => quiz.status === filterStatus.value
    );
  }

  return filtered;
});

// Methods
const formatDate = (dateString: string) => {
  const options: Intl.DateTimeFormatOptions = { 
    year: 'numeric', 
    month: 'short', 
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  };
  return new Date(dateString).toLocaleDateString(undefined, options);
};

const createItem = () => {
  if (activeTab.value === 'assignments') {
    const assignment = {
      id: Date.now(),
      title: newItem.title,
      description: newItem.description,
      course: newItem.course,
      dueDate: newItem.dueDate,
      submissions: 0,
      totalStudents: courses.value.find(c => c.title === newItem.course)?.students || 0,
      status: "draft",
    };

    assignments.value.push(assignment);
  } else {
    const quiz = {
      id: Date.now(),
      title: newItem.title,
      description: newItem.description,
      course: newItem.course,
      questions: 0, // Would be set when adding questions
      timeLimit: newItem.timeLimit,
      status: "draft",
    };

    quizzes.value.push(quiz);
  }

  // Reset form
  newItem.title = "";
  newItem.description = "";
  newItem.course = "";
  newItem.dueDate = "";
  newItem.timeLimit = 30;
  showCreateModal.value = false;
};
</script>