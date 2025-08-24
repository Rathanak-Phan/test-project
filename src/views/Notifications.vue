<template>
  <div
    class="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-300"
  >
    <!-- Header -->
    <header class="bg-white dark:bg-gray-800 shadow-sm">
      <div class="container mx-auto px-4 py-4">
        <div class="flex items-center justify-between">
          <div class="flex items-center">
            <router-link to="/" class="flex items-center mr-6">
              <div
                class="w-10 h-10 bg-indigo-600 rounded-lg flex items-center justify-center mr-3"
              >
                <span class="text-white font-bold text-xl">E</span>
              </div>
              <span class="text-gray-900 dark:text-white font-bold text-2xl"
                >E-edu</span
              >
            </router-link>
            <h1 class="text-2xl font-bold text-gray-900 dark:text-white">
              Notifications
            </h1>
          </div>
        </div>
      </div>
    </header>

    <div class="container mx-auto px-4 py-8">
      <div class="flex flex-col lg:flex-row gap-8">
        <!-- Sidebar -->
        <aside class="lg:w-1/4">
          <div
            class="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 sticky top-24"
          >
            <h2
              class="text-gray-900 dark:text-white font-semibold text-lg mb-4"
            >
              Notification Settings
            </h2>

            <div class="space-y-4 mb-6">
              <div
                v-for="setting in notificationSettings"
                :key="setting.id"
                class="flex items-center justify-between"
              >
                <div>
                  <h3 class="text-gray-800 dark:text-gray-200 font-medium">
                    {{ setting.name }}
                  </h3>
                  <p class="text-sm text-gray-600 dark:text-gray-400">
                    {{ setting.description }}
                  </p>
                </div>
                <label
                  :for="setting.id"
                  class="relative inline-flex items-center cursor-pointer"
                >
                  <input
                    type="checkbox"
                    :id="setting.id"
                    v-model="setting.enabled"
                    class="sr-only peer"
                  />
                  <div
                    class="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-indigo-600"
                  ></div>
                </label>
              </div>
            </div>

            <button
              @click="markAllAsRead"
              class="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-2 px-4 rounded-lg transition-colors flex items-center justify-center"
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
                  d="M5 13l4 4L19 7"
                />
              </svg>
              Mark All as Read
            </button>
          </div>
        </aside>

        <!-- Main Content -->
        <main class="lg:w-3/4">
          <!-- Filter Bar -->
          <div class="bg-white dark:bg-gray-800 rounded-lg shadow-md p-4 mb-6">
            <div
              class="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0"
            >
              <h2 class="text-xl font-semibold text-gray-900 dark:text-white">
                Notifications
                <span
                  class="ml-2 bg-indigo-100 dark:bg-indigo-900 text-indigo-800 dark:text-indigo-200 text-sm font-medium px-2.5 py-0.5 rounded"
                >
                  {{ unreadCount }} unread
                </span>
              </h2>

              <div class="flex space-x-2">
                <button
                  v-for="filter in filters"
                  :key="filter"
                  @click="activeFilter = filter"
                  :class="[
                    'px-4 py-2 rounded-lg text-sm font-medium transition-colors',
                    activeFilter === filter
                      ? 'bg-indigo-600 text-white'
                      : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600',
                  ]"
                >
                  {{ filter }}
                </button>
              </div>
            </div>
          </div>

          <!-- Notifications List -->
          <div class="space-y-4">
            <div
              v-for="notification in filteredNotifications"
              :key="notification.id"
              :class="[
                'bg-white dark:bg-gray-800 rounded-lg shadow-md p-4 transition-all duration-300 border-l-4',
                notification.read ? 'border-transparent' : 'border-indigo-500',
                notification.read ? 'opacity-80' : 'opacity-100',
              ]"
            >
              <div class="flex items-start">
                <div
                  :class="[
                    'flex-shrink-0 p-3 rounded-lg mr-4',
                    getNotificationIconBg(notification.type),
                  ]"
                >
                  <svg
                    class="w-6 h-6 text-white"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    v-html="getNotificationIcon(notification.type)"
                  />
                </div>

                <div class="flex-1 min-w-0">
                  <div class="flex items-center justify-between mb-1">
                    <h3
                      class="text-gray-900 dark:text-white font-medium truncate"
                    >
                      {{ notification.title }}
                    </h3>
                    <span
                      class="text-xs text-gray-500 dark:text-gray-400 whitespace-nowrap ml-2"
                    >
                      {{ formatTime(notification.time) }}
                    </span>
                  </div>

                  <p class="text-gray-600 dark:text-gray-400 mb-2">
                    {{ notification.message }}
                  </p>

                  <div v-if="notification.action" class="mt-2">
                    <button
                      @click="handleNotificationAction(notification)"
                      class="text-sm text-indigo-600 dark:text-indigo-400 hover:underline font-medium"
                    >
                      {{ notification.action }}
                    </button>
                  </div>
                </div>

                <div class="flex items-start ml-4">
                  <button
                    @click="toggleReadStatus(notification)"
                    class="p-1 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 rounded-full transition-colors"
                    :title="
                      notification.read ? 'Mark as unread' : 'Mark as read'
                    "
                  >
                    <svg
                      v-if="!notification.read"
                      class="w-5 h-5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        stroke-width="2"
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    <svg
                      v-else
                      class="w-5 h-5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        stroke-width="2"
                        d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
                      />
                    </svg>
                  </button>

                  <button
                    @click="deleteNotification(notification.id)"
                    class="p-1 text-gray-400 hover:text-red-500 rounded-full transition-colors ml-2"
                    title="Delete notification"
                  >
                    <svg
                      class="w-5 h-5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        stroke-width="2"
                        d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                      />
                    </svg>
                  </button>
                </div>
              </div>
            </div>

            <!-- Empty State -->
            <div
              v-if="filteredNotifications.length === 0"
              class="bg-white dark:bg-gray-800 rounded-lg shadow-md p-8 text-center"
            >
              <svg
                class="w-16 h-16 mx-auto text-gray-300 dark:text-gray-600 mb-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M14.857 17.082a23.848 23.848 0 005.454-1.31A8.967 8.967 0 0118 9.75v-.7V9A6 6 0 006 9v.75a8.967 8.967 0 01-2.312 6.022c1.733.64 3.56 1.085 5.455 1.31m5.714 0a24.255 24.255 0 01-5.714 0m5.714 0a3 3 0 11-5.714 0"
                />
              </svg>
              <h3
                class="text-xl font-medium text-gray-900 dark:text-white mb-2"
              >
                No notifications
              </h3>
              <p class="text-gray-500 dark:text-gray-400">
                {{
                  activeFilter === "All"
                    ? "You're all caught up!"
                    : `No ${activeFilter.toLowerCase()} notifications`
                }}
              </p>
            </div>
          </div>

          <!-- Load More Button -->
          <div v-if="hasMoreNotifications" class="mt-8 text-center">
            <button
              @click="loadMoreNotifications"
              class="bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700 text-indigo-600 dark:text-indigo-400 px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 shadow-sm transition-colors"
            >
              Load More Notifications
            </button>
          </div>
        </main>
      </div>
    </div>

    <!-- Footer -->
    <footer
      class="bg-gray-200 dark:bg-[#112D4E] pt-16 pb-8 transition-colors duration-300 mt-12"
    >
      <div class="container mx-auto px-4">
        <!-- Main Footer Content -->
        <div
          class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12"
        >
          <!-- Brand/Description Column -->
          <div>
            <div class="flex items-center mb-5">
              <div
                class="w-10 h-10 bg-indigo-600 rounded-lg flex items-center justify-center mr-3"
              >
                <span class="text-white font-bold text-xl">E</span>
              </div>
              <span class="text-gray-900 dark:text-white font-bold text-2xl"
                >E-edu</span
              >
            </div>
            <p class="mb-6 text-gray-600 dark:text-gray-400 leading-relaxed">
              Providing quality education through innovative online learning
              solutions. Expand your knowledge and grow your skills with our
              platform.
            </p>
            <div class="flex space-x-4">
              <a
                href="#"
                class="text-gray-500 dark:text-gray-400 hover:text-indigo-500 dark:hover:text-white transition-colors"
              >
                <!-- Facebook -->
                <svg class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path
                    fill-rule="evenodd"
                    d="M22 12c0-5.523-4.477-10-10-10S2 
                    6.477 2 12c0 4.991 3.657 9.128 
                    8.438 9.878v-6.987h-2.54V12h2.54V9.797
                    c0-2.506 1.492-3.89 
                    3.777-3.89 1.094 0 2.238.195 
                    2.238.195v2.46h-1.26c-1.243 
                    0-1.63.771-1.63 
                    1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 
                    21.128 22 16.991 22 12z"
                    clip-rule="evenodd"
                  />
                </svg>
              </a>
              <a
                href="#"
                class="text-gray-500 dark:text-gray-400 hover:text-indigo-500 dark:hover:text-white transition-colors"
              >
                <!-- Twitter -->
                <svg class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path
                    d="M8.29 20.251c7.547 0 11.675-6.253 
                    11.675-11.675 0-.178 
                    0-.355-.012-.53A8.348 8.348 0 
                    0022 5.92a8.19 8.19 0 
                    01-2.357.646 4.118 4.118 0 
                    001.804-2.27 8.224 8.224 0 
                    01-2.605.996 4.107 4.107 0 
                    00-6.993 3.743 11.65 11.65 0 
                    01-8.457-4.287 4.106 4.106 0 
                    001.27 5.477A4.072 4.072 0 
                    012.8 9.713v.052a4.105 4.105 0 
                    003.292 4.022 4.095 4.095 0 
                    01-1.853.07 4.108 4.108 0 
                    003.834 2.85A8.233 8.233 0 
                    012 18.407a11.616 11.616 0 
                    006.29 1.84"
                  />
                </svg>
              </a>
              <a
                href="#"
                class="text-gray-500 dark:text-gray-400 hover:text-indigo-500 dark:hover:text-white transition-colors"
              >
                <!-- Instagram -->
                <svg class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path
                    fill-rule="evenodd"
                    d="M12.315 2c2.43 
                    0 2.784.013 3.808.06 1.064.049 
                    1.791.218 2.427.465a4.902 4.902 0 
                    011.772 1.153 4.902 4.902 0 
                    011.153 1.772c.247.636.416 1.363.465 
                    2.427.048 1.067.06 1.407.06 
                    4.123v.08c0 2.643-.012 2.987-.06 
                    4.043-.049 1.064-.218 1.791-.465 
                    2.427a4.902 4.902 0 
                    01-1.153 1.772 4.902 4.902 0 
                    01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 
                    0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 
                    4.902 0 01-1.772-1.153 4.902 4.902 0 
                    01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 
                    011.153-1.772A4.902 4.902 0 
                    015.45 2.525c.636-.247 1.363-.416 
                    2.427-.465C8.901 2.013 9.256 2 
                    11.685 2h.63zM12 6.865a5.135 
                    5.135 0 110 10.27 5.135 5.135 0 
                    010-10.27zm0 1.802a3.333 3.333 0 
                    100 6.666 3.333 3.333 0 
                    000-6.666zM17.338 5.462a1.2 1.2 0 
                    110 2.4 1.2 1.2 0 010-2.4z"
                    clip-rule="evenodd"
                  />
                </svg>
              </a>
            </div>
          </div>

          <!-- Quick Links Column -->
          <div>
            <h3
              class="text-gray-900 dark:text-white font-semibold text-lg mb-6"
            >
              Quick Links
            </h3>
            <ul class="space-y-3">
              <li>
                <a
                  href="#"
                  class="text-gray-600 dark:text-gray-400 hover:text-indigo-500 dark:hover:text-white transition-colors"
                  >Home</a
                >
              </li>
              <li>
                <a
                  href="#"
                  class="text-gray-600 dark:text-gray-400 hover:text-indigo-500 dark:hover:text-white transition-colors"
                  >About Us</a
                >
              </li>
              <li>
                <a
                  href="#"
                  class="text-gray-600 dark:text-gray-400 hover:text-indigo-500 dark:hover:text-white transition-colors"
                  >Courses</a
                >
              </li>
              <li>
                <a
                  href="#"
                  class="text-gray-600 dark:text-gray-400 hover:text-indigo-500 dark:hover:text-white transition-colors"
                  >Instructors</a
                >
              </li>
              <li>
                <a
                  href="#"
                  class="text-gray-600 dark:text-gray-400 hover:text-indigo-500 dark:hover:text-white transition-colors"
                  >Pricing</a
                >
              </li>
              <li>
                <a
                  href="#"
                  class="text-gray-600 dark:text-gray-400 hover:text-indigo-500 dark:hover:text-white transition-colors"
                  >Blog</a
                >
              </li>
            </ul>
          </div>

          <!-- Programs Column -->
          <div>
            <h3
              class="text-gray-900 dark:text-white font-semibold text-lg mb-6"
            >
              Programs
            </h3>
            <ul class="space-y-3">
              <li>
                <a
                  href="#"
                  class="text-gray-600 dark:text-gray-400 hover:text-indigo-500 dark:hover:text-white transition-colors"
                  >Certification Courses</a
                >
              </li>
              <li>
                <a
                  href="#"
                  class="text-gray-600 dark:text-gray-400 hover:text-indigo-500 dark:hover:text-white transition-colors"
                  >Diploma Programs</a
                >
              </li>
              <li>
                <a
                  href="#"
                  class="text-gray-600 dark:text-gray-400 hover:text-indigo-500 dark:hover:text-white transition-colors"
                  >Skill Development</a
                >
              </li>
              <li>
                <a
                  href="#"
                  class="text-gray-600 dark:text-gray-400 hover:text-indigo-500 dark:hover:text-white transition-colors"
                  >Corporate Training</a
                >
              </li>
              <li>
                <a
                  href="#"
                  class="text-gray-600 dark:text-gray-400 hover:text-indigo-500 dark:hover:text-white transition-colors"
                  >Live Workshops</a
                >
              </li>
              <li>
                <a
                  href="#"
                  class="text-gray-600 dark:text-gray-400 hover:text-indigo-500 dark:hover:text-white transition-colors"
                  >Learning Paths</a
                >
              </li>
            </ul>
          </div>

          <!-- Contact/Newsletter Column -->
          <div>
            <h3
              class="text-gray-900 dark:text-white font-semibold text-lg mb-6"
            >
              Stay Updated
            </h3>
            <p class="text-gray-600 dark:text-gray-400 mb-4">
              Subscribe to our newsletter for the latest updates and course
              offerings.
            </p>
            <form class="mb-6">
              <div class="flex">
                <input
                  type="email"
                  placeholder="Your email address"
                  class="bg-gray-300 dark:bg-gray-700 text-gray-900 dark:text-white rounded-l-lg p-3 focus:outline-none focus:ring-2 focus:ring-indigo-500 w-full"
                />
                <button
                  type="submit"
                  class="bg-indigo-600 hover:bg-indigo-700 text-white rounded-r-lg px-4 transition-colors"
                >
                  Subscribe
                </button>
              </div>
            </form>
            <div
              class="flex items-center mt-4 text-gray-600 dark:text-gray-400"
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
                  d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 
                  19h14a2 2 0 002-2V7a2 2 0 
                  00-2-2H5a2 2 0 00-2 2v10a2 
                  2 0 002 2z"
                />
              </svg>
              support@e-edu.com
            </div>
            <div
              class="flex items-center mt-2 text-gray-600 dark:text-gray-400"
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
                  d="M3 5a2 2 0 012-2h3.28a1 1 0 
                  01.948.684l1.498 
                  4.493a1 1 0 01-.502 
                  1.21l-2.257 1.13a11.042 
                  11.042 0 005.516 
                  5.516l1.13-2.257a1 1 0 
                  011.21-.502l4.493 
                  1.498a1 1 0 01.684.949V19a2 2 
                  0 01-2 2h-1C9.716 21 
                  3 14.284 3 6V5z"
                />
              </svg>
              +1 (555) 123-4567
            </div>
          </div>
        </div>

        <!-- Bottom Section -->
        <div class="border-t border-gray-300 dark:border-gray-700 pt-8">
          <div class="flex flex-col md:flex-row justify-between items-center">
            <p class="text-gray-500 dark:text-gray-400 text-sm mb-4 md:mb-0">
              © 2023 E-edu. All rights reserved.
            </p>
            <div class="flex space-x-6">
              <a
                href="#"
                class="text-gray-500 dark:text-gray-400 hover:text-indigo-500 dark:hover:text-white text-sm transition-colors"
                >Privacy Policy</a
              >
              <a
                href="#"
                class="text-gray-500 dark:text-gray-400 hover:text-indigo-500 dark:hover:text-white text-sm transition-colors"
                >Terms of Service</a
              >
              <a
                href="#"
                class="text-gray-500 dark:text-gray-400 hover:text-indigo-500 dark:hover:text-white text-sm transition-colors"
                >Cookie Policy</a
              >
            </div>
          </div>
        </div>
      </div>
    </footer>
  </div>
</template>

<script>
export default {
  name: "NotificationView",
  data() {
    return {
      darkMode: false,
      showDropdown: false,
      activeFilter: "All",
      filters: ["All", "Unread", "Course", "System", "Community"],
      notificationSettings: [
        {
          id: "course-notifications",
          name: "Course Updates",
          description: "Get notified about new content and updates",
          enabled: true,
        },
        {
          id: "assignment-notifications",
          name: "Assignments",
          description: "Notifications about upcoming deadlines",
          enabled: true,
        },
        {
          id: "announcement-notifications",
          name: "Announcements",
          description: "Important announcements from instructors",
          enabled: true,
        },
        {
          id: "message-notifications",
          name: "Messages",
          description: "When you receive a new message",
          enabled: true,
        },
        {
          id: "promotion-notifications",
          name: "Promotions",
          description: "Special offers and new course alerts",
          enabled: false,
        },
      ],
      notifications: [
        {
          id: 1,
          type: "course",
          title: "New Content Available",
          message:
            'New lecture videos have been added to "Advanced Web Development" course.',
          time: new Date(Date.now() - 30 * 60 * 1000), // 30 minutes ago
          read: false,
          action: "View Course",
        },
        {
          id: 2,
          type: "assignment",
          title: "Assignment Due Soon",
          message:
            'Your assignment for "Vue.js Fundamentals" is due in 2 days.',
          time: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 hours ago
          read: false,
          action: "View Assignment",
        },
        {
          id: 3,
          type: "system",
          title: "System Maintenance",
          message:
            "Scheduled maintenance this weekend. The platform will be unavailable for 2 hours.",
          time: new Date(Date.now() - 5 * 60 * 60 * 1000), // 5 hours ago
          read: true,
          action: "Learn More",
        },
        {
          id: 4,
          type: "community",
          title: "New Discussion Reply",
          message:
            'John Smith replied to your question in the "JavaScript Basics" forum.',
          time: new Date(Date.now() - 10 * 60 * 60 * 1000), // 10 hours ago
          read: true,
          action: "View Discussion",
        },
        {
          id: 5,
          type: "course",
          title: "Course Completed",
          message:
            'Congratulations! You have successfully completed "HTML & CSS Mastery".',
          time: new Date(Date.now() - 24 * 60 * 60 * 1000), // 1 day ago
          read: true,
          action: "View Certificate",
        },
        {
          id: 6,
          type: "promotion",
          title: "Special Offer",
          message:
            "Get 20% off on all advanced courses this week. Limited time offer!",
          time: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000), // 2 days ago
          read: true,
          action: "Browse Courses",
        },
        {
          id: 7,
          type: "assignment",
          title: "Assignment Graded",
          message:
            'Your submission for "Project: Portfolio Website" has been graded.',
          time: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000), // 3 days ago
          read: true,
          action: "View Feedback",
        },
      ],
      hasMoreNotifications: true,
      userInitials: "AJ",
    };
  },
  computed: {
    filteredNotifications() {
      if (this.activeFilter === "All") {
        return this.notifications;
      } else if (this.activeFilter === "Unread") {
        return this.notifications.filter((n) => !n.read);
      } else {
        return this.notifications.filter(
          (n) => n.type === this.activeFilter.toLowerCase()
        );
      }
    },
    unreadCount() {
      return this.notifications.filter((n) => !n.read).length;
    },
  },
  methods: {
    toggleDarkMode() {
      this.darkMode = !this.darkMode;
      if (this.darkMode) {
        document.documentElement.classList.add("dark");
        localStorage.theme = "dark";
      } else {
        document.documentElement.classList.remove("dark");
        localStorage.theme = "light";
      }
    },
    getNotificationIcon(type) {
      const icons = {
        course:
          '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />',
        assignment:
          '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />',
        system:
          '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" /><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />',
        community:
          '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />',
        promotion:
          '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />',
      };
      return icons[type] || icons["system"];
    },
    getNotificationIconBg(type) {
      const backgrounds = {
        course: "bg-indigo-500",
        assignment: "bg-green-500",
        system: "bg-purple-500",
        community: "bg-blue-500",
        promotion: "bg-amber-500",
      };
      return backgrounds[type] || "bg-gray-500";
    },
    formatTime(time) {
      const now = new Date();
      const diffMs = now - time;
      const diffMins = Math.floor(diffMs / (1000 * 60));
      const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
      const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

      if (diffMins < 1) return "Just now";
      if (diffMins < 60) return `${diffMins} min ago`;
      if (diffHours < 24) return `${diffHours} hr ago`;
      if (diffDays === 1) return "Yesterday";
      if (diffDays < 7) return `${diffDays} days ago`;

      return time.toLocaleDateString();
    },
    toggleReadStatus(notification) {
      notification.read = !notification.read;
    },
    markAllAsRead() {
      this.notifications.forEach((notification) => {
        notification.read = true;
      });
    },
    deleteNotification(id) {
      this.notifications = this.notifications.filter((n) => n.id !== id);
    },
    handleNotificationAction(notification) {
      // Handle different notification actions
      switch (notification.type) {
        case "course":
          this.$router.push("/courses");
          break;
        case "assignment":
          this.$router.push("/assignments");
          break;
        case "promotion":
          this.$router.push("/courses");
          break;
        default:
          console.log("Notification action:", notification.action);
      }
    },
    loadMoreNotifications() {
      // Simulate loading more notifications
      const newNotifications = [
        {
          id: this.notifications.length + 1,
          type: "course",
          title: "New Course Available",
          message:
            'Check out our new course "React Native Mobile Development".',
          time: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000),
          read: true,
          action: "View Course",
        },
        {
          id: this.notifications.length + 2,
          type: "community",
          title: "You have a new follower",
          message: "Jane Doe started following you on the community platform.",
          time: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
          read: true,
          action: "View Profile",
        },
      ];

      this.notifications = [...this.notifications, ...newNotifications];
      this.hasMoreNotifications = false;
    },
    logout() {
      // Handle logout logic
      this.$router.push("/login");
    },
  },
  mounted() {
    // Check for saved dark mode preference
    if (
      localStorage.theme === "dark" ||
      (!("theme" in localStorage) &&
        window.matchMedia("(prefers-color-scheme: dark)").matches)
    ) {
      this.darkMode = true;
      document.documentElement.classList.add("dark");
    } else {
      this.darkMode = false;
      document.documentElement.classList.remove("dark");
    }

    // Close dropdown when clicking outside
    document.addEventListener("click", (e) => {
      if (!this.$el.contains(e.target)) {
        this.showDropdown = false;
      }
    });
  },
};
</script>
