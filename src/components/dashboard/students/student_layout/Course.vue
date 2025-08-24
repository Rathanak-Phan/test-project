<template>
    <div class="min-h-screen bg-gray-50 dark:bg-gray-900">
      <!-- Header -->
      <header class="bg-white dark:bg-gray-800 shadow">
        <div class="max-w-7xl mx-auto px-4 py-4 sm:px-6 lg:px-8 flex justify-between items-center">
          <h1 class="text-2xl font-bold text-gray-900 dark:text-white">Course Management Dashboard</h1>
          <div class="flex items-center space-x-4">
            <button class="p-2 rounded-full bg-gray-100 dark:bg-gray-700">
              <BellIcon class="h-6 w-6 text-gray-600 dark:text-gray-300" />
            </button>
            <div class="relative">
              <button @click="profileDropdownOpen = !profileDropdownOpen" class="flex items-center space-x-2">
                <img class="h-8 w-8 rounded-full" src="https://randomuser.me/api/portraits/men/1.jpg" alt="Profile">
                <span class="text-gray-700 dark:text-gray-300 text-sm font-medium">Admin</span>
                <ChevronDownIcon class="h-4 w-4 text-gray-500" />
              </button>
              <div v-if="profileDropdownOpen" class="origin-top-right absolute right-0 mt-2 w-48 rounded-md shadow-lg bg-white dark:bg-gray-800 ring-1 ring-black ring-opacity-5 z-10">
                <div class="py-1">
                  <a href="#" class="block px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700">Your Profile</a>
                  <a href="#" class="block px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700">Settings</a>
                  <a href="#" class="block px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700">Sign out</a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>
  
      <!-- Main Content -->
      <main class="max-w-7xl mx-auto px-4 py-6 sm:px-6 lg:px-8">
        <!-- Stats Cards -->
        <div class="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 mb-8">
          <div class="bg-white dark:bg-gray-800 overflow-hidden shadow rounded-lg">
            <div class="px-4 py-5 sm:p-6">
              <div class="flex items-center">
                <div class="flex-shrink-0 bg-blue-500 rounded-md p-3">
                  <UsersIcon class="h-6 w-6 text-white" />
                </div>
                <div class="ml-5 w-0 flex-1">
                  <dt class="text-sm font-medium text-gray-500 dark:text-gray-400 truncate">Total Students</dt>
                  <dd class="flex items-baseline">
                    <div class="text-2xl font-semibold text-gray-900 dark:text-white">1,234</div>
                    <div class="ml-2 flex items-baseline text-sm font-semibold text-green-600">
                      <ArrowUpIcon class="self-center flex-shrink-0 h-5 w-5 text-green-500" />
                      <span class="sr-only">Increased by</span>
                      12%
                    </div>
                  </dd>
                </div>
              </div>
            </div>
          </div>
  
          <div class="bg-white dark:bg-gray-800 overflow-hidden shadow rounded-lg">
            <div class="px-4 py-5 sm:p-6">
              <div class="flex items-center">
                <div class="flex-shrink-0 bg-green-500 rounded-md p-3">
                  <BookOpenIcon class="h-6 w-6 text-white" />
                </div>
                <div class="ml-5 w-0 flex-1">
                  <dt class="text-sm font-medium text-gray-500 dark:text-gray-400 truncate">Active Courses</dt>
                  <dd class="flex items-baseline">
                    <div class="text-2xl font-semibold text-gray-900 dark:text-white">24</div>
                    <div class="ml-2 flex items-baseline text-sm font-semibold text-green-600">
                      <ArrowUpIcon class="self-center flex-shrink-0 h-5 w-5 text-green-500" />
                      <span class="sr-only">Increased by</span>
                      3
                    </div>
                  </dd>
                </div>
              </div>
            </div>
          </div>
  
          <div class="bg-white dark:bg-gray-800 overflow-hidden shadow rounded-lg">
            <div class="px-4 py-5 sm:p-6">
              <div class="flex items-center">
                <div class="flex-shrink-0 bg-yellow-500 rounded-md p-3">
                  <ClockIcon class="h-6 w-6 text-white" />
                </div>
                <div class="ml-5 w-0 flex-1">
                  <dt class="text-sm font-medium text-gray-500 dark:text-gray-400 truncate">Avg. Completion</dt>
                  <dd class="flex items-baseline">
                    <div class="text-2xl font-semibold text-gray-900 dark:text-white">72%</div>
                    <div class="ml-2 flex items-baseline text-sm font-semibold text-red-600">
                      <ArrowDownIcon class="self-center flex-shrink-0 h-5 w-5 text-red-500" />
                      <span class="sr-only">Decreased by</span>
                      5%
                    </div>
                  </dd>
                </div>
              </div>
            </div>
          </div>
  
          <div class="bg-white dark:bg-gray-800 overflow-hidden shadow rounded-lg">
            <div class="px-4 py-5 sm:p-6">
              <div class="flex items-center">
                <div class="flex-shrink-0 bg-purple-500 rounded-md p-3">
                  <CurrencyDollarIcon class="h-6 w-6 text-white" />
                </div>
                <div class="ml-5 w-0 flex-1">
                  <dt class="text-sm font-medium text-gray-500 dark:text-gray-400 truncate">Revenue</dt>
                  <dd class="flex items-baseline">
                    <div class="text-2xl font-semibold text-gray-900 dark:text-white">$34,567</div>
                    <div class="ml-2 flex items-baseline text-sm font-semibold text-green-600">
                      <ArrowUpIcon class="self-center flex-shrink-0 h-5 w-5 text-green-500" />
                      <span class="sr-only">Increased by</span>
                      24%
                    </div>
                  </dd>
                </div>
              </div>
            </div>
          </div>
        </div>
  
        <!-- Courses Section -->
        <div class="bg-white dark:bg-gray-800 shadow rounded-lg overflow-hidden mb-8">
          <div class="px-4 py-5 sm:px-6 border-b border-gray-200 dark:border-gray-700 flex justify-between items-center">
            <h2 class="text-lg font-medium text-gray-900 dark:text-white">All Courses</h2>
            <div class="flex space-x-3">
              <div class="relative">
                <input 
                  type="text" 
                  v-model="searchQuery" 
                  placeholder="Search courses..." 
                  class="pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md text-sm focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
                >
                <SearchIcon class="h-5 w-5 text-gray-400 absolute left-3 top-2.5" />
              </div>
              <select 
                v-model="statusFilter" 
                class="border border-gray-300 dark:border-gray-600 rounded-md text-sm focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
              >
                <option value="all">All Status</option>
                <option value="active">Active</option>
                <option value="draft">Draft</option>
                <option value="archived">Archived</option>
              </select>
            </div>
          </div>
          <div class="divide-y divide-gray-200 dark:divide-gray-700">
            <!-- Course Table Header -->
            <div class="grid grid-cols-12 gap-4 px-4 py-3 bg-gray-50 dark:bg-gray-700 text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
              <div class="col-span-4">Course</div>
              <div class="col-span-2 text-center">Students</div>
              <div class="col-span-2 text-center">Completion</div>
              <div class="col-span-2 text-center">Status</div>
              <div class="col-span-2 text-center">Actions</div>
            </div>
            
            <!-- Course Rows -->
            <div 
              v-for="course in filteredCourses" 
              :key="course.id" 
              class="grid grid-cols-12 gap-4 px-4 py-4 items-center hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors duration-150"
            >
              <div class="col-span-4 flex items-center">
                <img :src="course.image" :alt="course.title" class="h-10 w-10 rounded-md object-cover mr-3">
                <div>
                  <h3 class="text-sm font-medium text-gray-900 dark:text-white">{{ course.title }}</h3>
                  <p class="text-xs text-gray-500 dark:text-gray-400 truncate">{{ course.description }}</p>
                </div>
              </div>
              <div class="col-span-2 text-center text-sm text-gray-900 dark:text-white">
                {{ course.students }}
              </div>
              <div class="col-span-2">
                <div class="flex items-center justify-center">
                  <div class="w-full max-w-xs">
                    <div class="flex justify-between text-xs text-gray-500 dark:text-gray-400 mb-1">
                      <span>{{ course.completionRate }}%</span>
                    </div>
                    <div class="w-full bg-gray-200 dark:bg-gray-600 rounded-full h-2">
                      <div 
                        class="bg-blue-500 h-2 rounded-full" 
                        :style="{ width: course.completionRate + '%' }"
                      ></div>
                    </div>
                  </div>
                </div>
              </div>
              <div class="col-span-2 text-center">
                <span 
                  class="px-2 py-1 text-xs rounded-full"
                  :class="{
                    'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200': course.status === 'active',
                    'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200': course.status === 'draft',
                    'bg-gray-100 text-gray-800 dark:bg-gray-600 dark:text-gray-200': course.status === 'archived'
                  }"
                >
                  {{ course.status }}
                </span>
              </div>
              <div class="col-span-2 flex justify-center space-x-2">
                <button 
                  @click="viewCourse(course.id)"
                  class="p-1 text-blue-500 hover:text-blue-700 dark:hover:text-blue-400"
                  title="View Course"
                >
                  <EyeIcon class="h-5 w-5" />
                </button>
                <button 
                  class="p-1 text-green-500 hover:text-green-700 dark:hover:text-green-400"
                  title="Edit Course"
                >
                  <PencilIcon class="h-5 w-5" />
                </button>
                <button 
                  class="p-1 text-red-500 hover:text-red-700 dark:hover:text-red-400"
                  title="Delete Course"
                >
                  <TrashIcon class="h-5 w-5" />
                </button>
              </div>
            </div>
          </div>
          <div class="px-4 py-3 bg-gray-50 dark:bg-gray-700 border-t border-gray-200 dark:border-gray-700 flex items-center justify-between">
            <div class="text-sm text-gray-700 dark:text-gray-300">
              Showing <span class="font-medium">1</span> to <span class="font-medium">10</span> of <span class="font-medium">24</span> courses
            </div>
            <div class="flex space-x-2">
              <button class="px-3 py-1 border border-gray-300 dark:border-gray-600 rounded-md text-sm font-medium text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700">
                Previous
              </button>
              <button class="px-3 py-1 border border-gray-300 dark:border-gray-600 rounded-md text-sm font-medium text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700">
                Next
              </button>
            </div>
          </div>
        </div>
  
        <!-- Recent Activity -->
        <div class="bg-white dark:bg-gray-800 shadow rounded-lg overflow-hidden">
          <div class="px-4 py-5 sm:px-6 border-b border-gray-200 dark:border-gray-700">
            <h2 class="text-lg font-medium text-gray-900 dark:text-white">Recent Student Activity</h2>
          </div>
          <div class="divide-y divide-gray-200 dark:divide-gray-700">
            <div v-for="activity in recentActivities" :key="activity.id" class="px-4 py-4">
              <div class="flex items-center">
                <img :src="activity.user.avatar" :alt="activity.user.name" class="h-10 w-10 rounded-full mr-3">
                <div class="flex-1 min-w-0">
                  <p class="text-sm font-medium text-gray-900 dark:text-white truncate">
                    {{ activity.user.name }}
                  </p>
                  <p class="text-sm text-gray-500 dark:text-gray-400 truncate">
                    {{ activity.action }} in {{ activity.course }}
                  </p>
                </div>
                <div class="ml-4 text-xs text-gray-500 dark:text-gray-400">
                  {{ activity.time }}
                </div>
              </div>
            </div>
          </div>
          <div class="px-4 py-3 bg-gray-50 dark:bg-gray-700 border-t border-gray-200 dark:border-gray-700 text-center">
            <a href="#" class="text-sm font-medium text-blue-600 dark:text-blue-400 hover:text-blue-500">
              View all activity
            </a>
          </div>
        </div>
      </main>
    </div>
  </template>
  
  <script>
  import { ref, computed } from 'vue'
  import {
    BellIcon,
    ChevronDownIcon,
    SearchIcon,
    UsersIcon,
    BookOpenIcon,
    ClockIcon,
    CurrencyDollarIcon,
    EyeIcon,
    PencilIcon,
    TrashIcon,
    ArrowUpIcon,
    ArrowDownIcon
  } from '@heroicons/vue/outline'
  
  export default {
    components: {
      BellIcon,
      ChevronDownIcon,
      SearchIcon,
      UsersIcon,
      BookOpenIcon,
      ClockIcon,
      CurrencyDollarIcon,
      EyeIcon,
      PencilIcon,
      TrashIcon,
      ArrowUpIcon,
      ArrowDownIcon
    },
    setup() {
      const profileDropdownOpen = ref(false)
      const searchQuery = ref('')
      const statusFilter = ref('all')
      
      const courses = ref([
        {
          id: 1,
          title: "Web Development Fundamentals",
          description: "Learn HTML, CSS, and JavaScript to build modern websites",
          image: "/placeholder-webdev.jpg",
          students: 342,
          completionRate: 78,
          status: "active"
        },
        {
          id: 2,
          title: "Advanced UI/UX Design",
          description: "Master Figma and design thinking methodologies",
          image: "/placeholder-uiux.jpg",
          students: 215,
          completionRate: 65,
          status: "active"
        },
        {
          id: 3,
          title: "Data Science Essentials",
          description: "Introduction to Python for data analysis and visualization",
          image: "/placeholder-datascience.jpg",
          students: 178,
          completionRate: 52,
          status: "active"
        },
        {
          id: 4,
          title: "Mobile App Development",
          description: "Build cross-platform apps with Flutter and Dart",
          image: "/placeholder-mobile.jpg",
          students: 126,
          completionRate: 89,
          status: "active"
        },
        {
          id: 5,
          title: "Cybersecurity Fundamentals",
          description: "Learn to protect systems from digital attacks",
          image: "/placeholder-cyber.jpg",
          students: 98,
          completionRate: 45,
          status: "active"
        },
        {
          id: 6,
          title: "Cloud Computing",
          description: "AWS, Azure and Google Cloud platform basics",
          image: "/placeholder-cloud.jpg",
          students: 0,
          completionRate: 0,
          status: "draft"
        },
        {
          id: 7,
          title: "Blockchain Development",
          description: "Introduction to Ethereum and smart contracts",
          image: "/placeholder-blockchain.jpg",
          students: 56,
          completionRate: 32,
          status: "active"
        },
        {
          id: 8,
          title: "Digital Marketing",
          description: "SEO, social media and content marketing strategies",
          image: "/placeholder-marketing.jpg",
          students: 231,
          completionRate: 71,
          status: "active"
        },
        {
          id: 9,
          title: "Game Development",
          description: "Create games with Unity and C#",
          image: "/placeholder-game.jpg",
          students: 87,
          completionRate: 63,
          status: "active"
        },
        {
          id: 10,
          title: "Legacy Systems",
          description: "Maintaining COBOL applications",
          image: "/placeholder-legacy.jpg",
          students: 12,
          completionRate: 100,
          status: "archived"
        }
      ])
  
      const recentActivities = ref([
        {
          id: 1,
          user: {
            name: "John Smith",
            avatar: "https://randomuser.me/api/portraits/men/32.jpg"
          },
          action: "completed Module 3",
          course: "Web Development",
          time: "10 min ago"
        },
        {
          id: 2,
          user: {
            name: "Sarah Johnson",
            avatar: "https://randomuser.me/api/portraits/women/44.jpg"
          },
          action: "submitted assignment",
          course: "UI/UX Design",
          time: "25 min ago"
        },
        {
          id: 3,
          user: {
            name: "Michael Chen",
            avatar: "https://randomuser.me/api/portraits/men/67.jpg"
          },
          action: "asked a question",
          course: "Data Science",
          time: "1 hour ago"
        },
        {
          id: 4,
          user: {
            name: "Emily Wilson",
            avatar: "https://randomuser.me/api/portraits/women/28.jpg"
          },
          action: "enrolled in",
          course: "Mobile App Development",
          time: "2 hours ago"
        },
        {
          id: 5,
          user: {
            name: "David Brown",
            avatar: "https://randomuser.me/api/portraits/men/15.jpg"
          },
          action: "completed course",
          course: "Cybersecurity",
          time: "5 hours ago"
        }
      ])
  
      const filteredCourses = computed(() => {
        return courses.value.filter(course => {
          const matchesSearch = course.title.toLowerCase().includes(searchQuery.value.toLowerCase()) || 
                              course.description.toLowerCase().includes(searchQuery.value.toLowerCase())
          const matchesStatus = statusFilter.value === 'all' || course.status === statusFilter.value
          return matchesSearch && matchesStatus
        })
      })
  
      const viewCourse = (courseId) => {
        // In a real app, this would navigate to the course dashboard
        console.log(`Viewing course ${courseId}`)
        // Example: router.push(`/courses/${courseId}`)
      }
  
      return {
        profileDropdownOpen,
        searchQuery,
        statusFilter,
        courses,
        recentActivities,
        filteredCourses,
        viewCourse
      }
    }
  }
  </script>