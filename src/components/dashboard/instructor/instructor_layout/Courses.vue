<template>
  <div class="min-h-screen bg-gray-50 dark:bg-gray-900">
    <!-- Header Section -->
    <div class="bg-white dark:bg-gray-800 shadow-sm border-b dark:border-gray-700">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex justify-between items-center py-6">
          <div>
            <h1 class="text-3xl font-bold text-gray-900 dark:text-white">My Courses</h1>
            <p class="text-gray-600 dark:text-gray-300 mt-1">Manage and organize your courses</p>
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
            Create New Course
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
      <!-- Manage Courses Tab -->
      <div v-if="activeTab === 'courses'" class="space-y-6">
        <div class="flex justify-between items-center">
          <h2 class="text-2xl font-bold text-gray-900 dark:text-white">
            All Courses ({{ courses.length }})
          </h2>
          <div class="flex space-x-4">
            <select
              v-model="filterCategory"
              class="border border-gray-300 dark:border-gray-600 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
            >
              <option value="">All Categories</option>
              <option
                v-for="category in categories"
                :key="category.id"
                :value="category.name"
              >
                {{ category.name }}
              </option>
            </select>
            <input
              v-model="searchTerm"
              type="text"
              placeholder="Search courses..."
              class="border border-gray-300 dark:border-gray-600 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
            />
          </div>
        </div>

        <!-- Courses Grid -->
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div
            v-for="course in filteredCourses"
            :key="course.id"
            class="bg-white dark:bg-gray-800 rounded-lg shadow-md hover:shadow-lg transition-shadow border dark:border-gray-700"
          >
            <div
              class="aspect-video bg-gradient-to-r from-blue-500 to-purple-600 rounded-t-lg relative"
            >
              <div class="absolute top-4 left-4">
                <span
                  class="bg-white dark:bg-gray-800 bg-opacity-90 dark:bg-opacity-90 text-gray-800 dark:text-white px-2 py-1 rounded text-sm font-medium"
                >
                  {{ course.category }}
                </span>
              </div>
              <div class="absolute bottom-4 left-4 text-white">
                <h3 class="text-lg font-bold">{{ course.title }}</h3>
              </div>
            </div>
            <div class="p-6">
              <p class="text-gray-600 dark:text-gray-300 text-sm mb-4">{{ course.description }}</p>
              <div
                class="flex justify-between items-center text-sm text-gray-500 dark:text-gray-400 mb-4"
              >
                <span>{{ course.students }} students</span>
                <span>{{ course.lessons }} lessons</span>
                <span
                  class="capitalize px-2 py-1 rounded-full text-xs"
                  :class="{
                    'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200':
                      course.status === 'published',
                    'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200': course.status === 'draft',
                    'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200': course.status === 'archived',
                  }"
                >
                  {{ course.status }}
                </span>
              </div>
              <div class="flex space-x-2">
                <button
                  class="flex-1 bg-blue-600 dark:bg-blue-700 text-white py-2 px-4 rounded-lg hover:bg-blue-700 dark:hover:bg-blue-800 transition-colors text-sm"
                >
                  Edit Course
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

      <!-- Categories Tab -->
      <div v-if="activeTab === 'categories'" class="space-y-6">
        <div class="flex justify-between items-center">
          <h2 class="text-2xl font-bold text-gray-900 dark:text-white">Course Categories</h2>
          <button
            @click="showCategoryModal = true"
            class="bg-green-600 dark:bg-green-700 text-white px-4 py-2 rounded-lg hover:bg-green-700 dark:hover:bg-green-800 transition-colors flex items-center"
          >
            <svg
              class="w-4 h-4 mr-2"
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
            Add Category
          </button>
        </div>

        <!-- Categories List -->
        <div class="bg-white dark:bg-gray-800 rounded-lg shadow overflow-hidden border dark:border-gray-700">
          <table class="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
            <thead class="bg-gray-50 dark:bg-gray-700">
              <tr>
                <th
                  class="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider"
                >
                  Category
                </th>
                <th
                  class="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider"
                >
                  Description
                </th>
                <th
                  class="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider"
                >
                  Courses
                </th>
                <th
                  class="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider"
                >
                  Actions
                </th>
              </tr>
            </thead>
            <tbody class="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
              <tr v-for="category in categories" :key="category.id">
                <td class="px-6 py-4 whitespace-nowrap">
                  <div class="flex items-center">
                    <div
                      class="w-8 h-8 rounded-full mr-3"
                      :style="{ backgroundColor: category.color }"
                    ></div>
                    <div class="text-sm font-medium text-gray-900 dark:text-white">
                      {{ category.name }}
                    </div>
                  </div>
                </td>
                <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">
                  {{ category.description }}
                </td>
                <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">
                  {{ category.courseCount }} courses
                </td>
                <td
                  class="px-6 py-4 whitespace-nowrap text-right text-sm font-medium"
                >
                  <button class="text-blue-600 dark:text-blue-400 hover:text-blue-900 dark:hover:text-blue-300 mr-4">
                    Edit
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
    </div>

    <!-- Create Course Modal -->
    <div
      v-if="showCreateModal"
      class="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50"
    >
      <div
        class="relative top-20 mx-auto p-5 border w-96 shadow-lg rounded-md bg-white dark:bg-gray-800"
      >
        <div class="mt-3">
          <h3 class="text-lg font-medium text-gray-900 dark:text-white mb-4">
            Create New Course
          </h3>
          <form @submit.prevent="createCourse" class="space-y-4">
            <div>
              <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1"
                >Course Title</label
              >
              <input
                v-model="newCourse.title"
                type="text"
                required
                class="w-full border border-gray-300 dark:border-gray-600 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
                placeholder="Enter course title"
              />
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1"
                >Description</label
              >
              <textarea
                v-model="newCourse.description"
                rows="3"
                class="w-full border border-gray-300 dark:border-gray-600 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
                placeholder="Enter course description"
              ></textarea>
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1"
                >Category</label
              >
              <select
                v-model="newCourse.category"
                required
                class="w-full border border-gray-300 dark:border-gray-600 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
              >
                <option value="">Select a category</option>
                <option
                  v-for="category in categories"
                  :key="category.id"
                  :value="category.name"
                >
                  {{ category.name }}
                </option>
              </select>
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
                Create Course
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>

    <!-- Add Category Modal -->
    <div
      v-if="showCategoryModal"
      class="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50"
    >
      <div
        class="relative top-20 mx-auto p-5 border w-96 shadow-lg rounded-md bg-white dark:bg-gray-800"
      >
        <div class="mt-3">
          <h3 class="text-lg font-medium text-gray-900 dark:text-white mb-4">
            Add New Category
          </h3>
          <form @submit.prevent="addCategory" class="space-y-4">
            <div>
              <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1"
                >Category Name</label
              >
              <input
                v-model="newCategory.name"
                type="text"
                required
                class="w-full border border-gray-300 dark:border-gray-600 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
                placeholder="Enter category name"
              />
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1"
                >Description</label
              >
              <textarea
                v-model="newCategory.description"
                rows="3"
                class="w-full border border-gray-300 dark:border-gray-600 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
                placeholder="Enter category description"
              ></textarea>
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1"
                >Color</label
              >
              <input
                v-model="newCategory.color"
                type="color"
                class="w-full h-10 border border-gray-300 dark:border-gray-600 rounded-lg"
              />
            </div>
            <div class="flex justify-end space-x-3 pt-4">
              <button
                type="button"
                @click="showCategoryModal = false"
                class="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                class="px-4 py-2 bg-green-600 dark:bg-green-700 text-white rounded-lg hover:bg-green-700 dark:hover:bg-green-800 transition-colors"
              >
                Add Category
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
const activeTab = ref("courses");
const showCreateModal = ref(false);
const showCategoryModal = ref(false);
const searchTerm = ref("");
const filterCategory = ref("");

// Tabs configuration
const tabs = [
  { id: "courses", name: "Manage Courses" },
  { id: "categories", name: "Categories" },
];

// Sample data
const courses = ref([
  {
    id: 1,
    title: "Introduction to Web Development",
    description: "Learn the basics of HTML, CSS, and JavaScript",
    category: "Programming",
    students: 245,
    lessons: 12,
    status: "published",
  },
  {
    id: 2,
    title: "Advanced React Concepts",
    description: "Master advanced React patterns and hooks",
    category: "Programming",
    students: 189,
    lessons: 8,
    status: "published",
  },
  {
    id: 3,
    title: "Digital Marketing Fundamentals",
    description: "Learn essential digital marketing strategies",
    category: "Marketing",
    students: 156,
    lessons: 10,
    status: "draft",
  },
  {
    id: 4,
    title: "Data Science with Python",
    description: "Introduction to data analysis and machine learning",
    category: "Data Science",
    students: 98,
    lessons: 15,
    status: "published",
  },
  {
    id: 5,
    title: "UI/UX Design Principles",
    description: "Learn the fundamentals of user interface and experience design",
    category: "Design",
    students: 75,
    lessons: 6,
    status: "archived",
  },
  {
    id: 6,
    title: "SEO Best Practices",
    description: "Optimize your website for search engines",
    category: "Marketing",
    students: 120,
    lessons: 5,
    status: "draft",
  },
  {
    id: 7,
    title: "Machine Learning Basics",
    description: "An introduction to machine learning concepts and algorithms",
    category: "Data Science",
    students: 200,
    lessons: 10,
    status: "published",
  },
  {
    id: 8,
    title: "Graphic Design Essentials",
    description: "Learn the basics of graphic design and visual communication",
    category: "Design",
    students: 50,
    lessons: 4,
    status: "draft",
  },
]);

const categories = ref([
  {
    id: 1,
    name: "Programming",
    description: "Web development, mobile apps, and software engineering",
    color: "#3B82F6",
    courseCount: 2,
  },
  {
    id: 2,
    name: "Marketing",
    description: "Digital marketing, SEO, and social media strategies",
    color: "#10B981",
    courseCount: 1,
  },
  {
    id: 3,
    name: "Data Science",
    description: "Data analysis, machine learning, and statistics",
    color: "#8B5CF6",
    courseCount: 1,
  },
  {
    id: 4,
    name: "Design",
    description: "UI/UX design, graphic design, and visual arts",
    color: "#F59E0B",
    courseCount: 0,
  },
]);

// Form data
const newCourse = reactive({
  title: "",
  description: "",
  category: "",
});

const newCategory = reactive({
  name: "",
  description: "",
  color: "#3B82F6",
});

// Computed properties
const filteredCourses = computed(() => {
  let filtered = courses.value;

  if (searchTerm.value) {
    filtered = filtered.filter(
      (course) =>
        course.title.toLowerCase().includes(searchTerm.value.toLowerCase()) ||
        course.description
          .toLowerCase()
          .includes(searchTerm.value.toLowerCase())
    );
  }

  if (filterCategory.value) {
    filtered = filtered.filter(
      (course) => course.category === filterCategory.value
    );
  }

  return filtered;
});

// Methods
const createCourse = () => {
  const course = {
    id: Date.now(),
    title: newCourse.title,
    description: newCourse.description,
    category: newCourse.category,
    students: 0,
    lessons: 0,
    status: "draft",
  };

  courses.value.push(course);

  // Reset form
  newCourse.title = "";
  newCourse.description = "";
  newCourse.category = "";
  showCreateModal.value = false;

  // Update category course count
  const category = categories.value.find((cat) => cat.name === course.category);
  if (category) {
    category.courseCount++;
  }
};

const addCategory = () => {
  const category = {
    id: Date.now(),
    name: newCategory.name,
    description: newCategory.description,
    color: newCategory.color,
    courseCount: 0,
  };

  categories.value.push(category);

  // Reset form
  newCategory.name = "";
  newCategory.description = "";
  newCategory.color = "#3B82F6";
  showCategoryModal.value = false;
};
</script>
