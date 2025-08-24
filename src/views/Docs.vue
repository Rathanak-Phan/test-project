<template>
  <div
    class="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-300"
  >
    <!-- Header -->
    <header class="bg-white dark:bg-gray-800 shadow-sm">
      <div class="container mx-auto px-4 py-4">
        <div class="flex items-center justify-between">
          <div class="flex items-center">
            <div
              class="w-10 h-10 bg-indigo-600 rounded-lg flex items-center justify-center mr-3"
            >
              <span class="text-white font-bold text-xl">E</span>
            </div>
            <span class="text-gray-900 dark:text-white font-bold text-2xl"
              >E-edu Docs</span
            >
          </div>
          <div class="flex items-center space-x-4">
            <div class="relative">
              <input
                type="text"
                placeholder="Search documentation..."
                class="bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white rounded-lg pl-10 pr-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500 w-64"
                v-model="searchQuery"
              />
              <svg
                class="w-5 h-5 text-gray-400 absolute left-3 top-2.5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </header>

    <div class="container mx-auto px-4 py-8">
      <div class="flex flex-col lg:flex-row gap-8">
        <!-- Sidebar Navigation -->
        <aside class="lg:w-1/4">
          <div
            class="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 sticky top-24"
          >
            <h2
              class="text-gray-900 dark:text-white font-semibold text-lg mb-4"
            >
              Documentation
            </h2>
            <ul class="space-y-2">
              <li v-for="section in sidebarSections" :key="section.title">
                <button
                  @click="toggleSection(section)"
                  class="flex items-center justify-between w-full text-left py-2 text-gray-700 dark:text-gray-300 hover:text-indigo-600 dark:hover:text-white font-medium"
                >
                  <span>{{ section.title }}</span>
                  <svg
                    class="w-4 h-4 transition-transform duration-300"
                    :class="{ 'rotate-90': section.open }"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                </button>
                <div v-if="section.open" class="ml-4 mt-1 space-y-2">
                  <a
                    v-for="item in section.items"
                    :key="item"
                    href="#"
                    class="block py-1 text-sm text-gray-600 dark:text-gray-400 hover:text-indigo-600 dark:hover:text-white"
                    @click.prevent="scrollTo(item)"
                  >
                    {{ item }}
                  </a>
                </div>
              </li>
            </ul>

            <div
              class="mt-8 pt-6 border-t border-gray-200 dark:border-gray-700"
            >
              <h3
                class="text-gray-900 dark:text-white font-semibold text-md mb-3"
              >
                Need Help?
              </h3>
              <p class="text-sm text-gray-600 dark:text-gray-400 mb-4">
                Can't find what you're looking for? Our support team is here to
                help.
              </p>
              <a
                href="#"
                class="inline-flex items-center text-indigo-600 dark:text-indigo-400 hover:underline text-sm"
              >
                <svg
                  class="w-4 h-4 mr-1"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"
                  />
                </svg>
                Contact Support
              </a>
            </div>
          </div>
        </aside>

        <!-- Main Content -->
        <main class="lg:w-3/4">
          <!-- Hero Section -->
          <section
            class="bg-white dark:bg-gray-800 rounded-lg shadow-md p-8 mb-8"
          >
            <h1 class="text-3xl font-bold text-gray-900 dark:text-white mb-4">
              E-edu Documentation
            </h1>
            <p class="text-gray-600 dark:text-gray-400 text-lg mb-6">
              Welcome to the E-edu documentation. Here you'll find comprehensive
              guides and documentation to help you start working with E-edu as
              quickly as possible.
            </p>
            <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div
                class="bg-indigo-50 dark:bg-indigo-900/20 rounded-lg p-4 flex items-start"
              >
                <div
                  class="bg-indigo-100 dark:bg-indigo-800 p-2 rounded-lg mr-4"
                >
                  <svg
                    class="w-6 h-6 text-indigo-600 dark:text-indigo-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M12 6v6m0 0v6m0-6h6m-6 0H6"
                    />
                  </svg>
                </div>
                <div>
                  <h3 class="font-semibold text-gray-900 dark:text-white mb-1">
                    Get Started
                  </h3>
                  <p class="text-sm text-gray-600 dark:text-gray-400">
                    New to E-edu? Start here for a quick overview.
                  </p>
                </div>
              </div>
              <div
                class="bg-purple-50 dark:bg-purple-900/20 rounded-lg p-4 flex items-start"
              >
                <div
                  class="bg-purple-100 dark:bg-purple-800 p-2 rounded-lg mr-4"
                >
                  <svg
                    class="w-6 h-6 text-purple-600 dark:text-purple-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
                    />
                  </svg>
                </div>
                <div>
                  <h3 class="font-semibold text-gray-900 dark:text-white mb-1">
                    Guides
                  </h3>
                  <p class="text-sm text-gray-600 dark:text-gray-400">
                    Step-by-step instructions for common tasks.
                  </p>
                </div>
              </div>
              <div
                class="bg-green-50 dark:bg-green-900/20 rounded-lg p-4 flex items-start"
              >
                <div class="bg-green-100 dark:bg-green-800 p-2 rounded-lg mr-4">
                  <svg
                    class="w-6 h-6 text-green-600 dark:text-green-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                </div>
                <div>
                  <h3 class="font-semibold text-gray-900 dark:text-white mb-1">
                    FAQ
                  </h3>
                  <p class="text-sm text-gray-600 dark:text-gray-400">
                    Find answers to frequently asked questions.
                  </p>
                </div>
              </div>
            </div>
          </section>

          <!-- Getting Started Section -->
          <section
            id="getting-started"
            class="bg-white dark:bg-gray-800 rounded-lg shadow-md p-8 mb-8"
          >
            <h2 class="text-2xl font-bold text-gray-900 dark:text-white mb-6">
              Getting Started
            </h2>

            <div class="space-y-6">
              <div>
                <h3
                  class="text-xl font-semibold text-gray-900 dark:text-white mb-3"
                >
                  Creating an Account
                </h3>
                <p class="text-gray-600 dark:text-gray-400 mb-4">
                  To get started with E-edu, you'll first need to create an
                  account. Click on the "Sign Up" button in the top right corner
                  of the homepage and fill in your details.
                </p>
                <div class="bg-gray-100 dark:bg-gray-700 rounded-lg p-4 mb-4">
                  <ol
                    class="list-decimal pl-5 text-gray-600 dark:text-gray-400 space-y-2"
                  >
                    <li>Go to the E-edu homepage</li>
                    <li>Click on "Sign Up" in the top right corner</li>
                    <li>Fill in your email, name, and password</li>
                    <li>Verify your email address</li>
                    <li>Complete your profile setup</li>
                  </ol>
                </div>
              </div>

              <div>
                <h3
                  class="text-xl font-semibold text-gray-900 dark:text-white mb-3"
                >
                  Navigating the Dashboard
                </h3>
                <p class="text-gray-600 dark:text-gray-400 mb-4">
                  Once you've created your account, you'll be taken to your
                  personalized dashboard. From here, you can access all your
                  courses, track your progress, and discover new learning
                  opportunities.
                </p>
                <div class="bg-gray-800 rounded-lg p-3 mb-4">
                  <img
                    src="https://via.placeholder.com/800x400/4a5568/ffffff?text=Dashboard+Preview"
                    alt="Dashboard preview"
                    class="rounded"
                  />
                </div>
              </div>

              <div>
                <h3
                  class="text-xl font-semibold text-gray-900 dark:text-white mb-3"
                >
                  Finding Courses
                </h3>
                <p class="text-gray-600 dark:text-gray-400">
                  Browse our extensive catalog of courses by category, skill
                  level, or using the search function. You can preview course
                  content before enrolling to ensure it matches your learning
                  goals.
                </p>
              </div>
            </div>
          </section>

          <!-- Course Management Section -->
          <section
            id="course-management"
            class="bg-white dark:bg-gray-800 rounded-lg shadow-md p-8 mb-8"
          >
            <h2 class="text-2xl font-bold text-gray-900 dark:text-white mb-6">
              Course Management
            </h2>

            <div class="space-y-6">
              <div>
                <h3
                  class="text-xl font-semibold text-gray-900 dark:text-white mb-3"
                >
                  Enrolling in Courses
                </h3>
                <p class="text-gray-600 dark:text-gray-400 mb-4">
                  Enrolling in a course is simple. Once you've found a course
                  you're interested in, click the "Enroll Now" button on the
                  course page. Some courses may be free, while others require
                  payment.
                </p>
                <div class="bg-gray-100 dark:bg-gray-700 rounded-lg p-4">
                  <h4 class="font-medium text-gray-900 dark:text-white mb-2">
                    Course Enrollment Options:
                  </h4>
                  <ul
                    class="list-disc pl-5 text-gray-600 dark:text-gray-400 space-y-1"
                  >
                    <li>
                      <span class="font-medium">Free Courses:</span> Click
                      "Enroll Now" and start learning immediately
                    </li>
                    <li>
                      <span class="font-medium">Paid Courses:</span> Complete
                      the payment process to gain access
                    </li>
                    <li>
                      <span class="font-medium">Subscription:</span> Access all
                      courses with our monthly subscription plan
                    </li>
                  </ul>
                </div>
              </div>

              <div>
                <h3
                  class="text-xl font-semibold text-gray-900 dark:text-white mb-3"
                >
                  Tracking Progress
                </h3>
                <p class="text-gray-600 dark:text-gray-400 mb-4">
                  E-edu provides comprehensive progress tracking tools. You can
                  see your completion percentage, quiz scores, and time spent on
                  each course from your dashboard.
                </p>
                <div class="bg-gray-100 dark:bg-gray-700 rounded-lg p-4">
                  <h4 class="font-medium text-gray-900 dark:text-white mb-2">
                    Progress Features:
                  </h4>
                  <ul
                    class="list-disc pl-5 text-gray-600 dark:text-gray-400 space-y-1"
                  >
                    <li>Completion percentage for each course</li>
                    <li>Quiz and assignment scores</li>
                    <li>Time tracking for learning activities</li>
                    <li>Downloadable certificates upon completion</li>
                  </ul>
                </div>
              </div>
            </div>
          </section>

          <!-- Instructor Guides Section -->
          <section
            id="instructor-guides"
            class="bg-white dark:bg-gray-800 rounded-lg shadow-md p-8 mb-8"
          >
            <h2 class="text-2xl font-bold text-gray-900 dark:text-white mb-6">
              Instructor Guides
            </h2>

            <div class="space-y-6">
              <div>
                <h3
                  class="text-xl font-semibold text-gray-900 dark:text-white mb-3"
                >
                  Becoming an Instructor
                </h3>
                <p class="text-gray-600 dark:text-gray-400 mb-4">
                  Share your knowledge with the E-edu community by becoming an
                  instructor. Our platform provides all the tools you need to
                  create engaging courses and connect with students worldwide.
                </p>
                <div class="bg-gray-100 dark:bg-gray-700 rounded-lg p-4">
                  <h4 class="font-medium text-gray-900 dark:text-white mb-2">
                    Instructor Requirements:
                  </h4>
                  <ul
                    class="list-disc pl-5 text-gray-600 dark:text-gray-400 space-y-1"
                  >
                    <li>Expertise in your subject area</li>
                    <li>Ability to create high-quality educational content</li>
                    <li>Complete the instructor application process</li>
                    <li>Agree to our instructor terms and conditions</li>
                  </ul>
                </div>
              </div>

              <div>
                <h3
                  class="text-xl font-semibold text-gray-900 dark:text-white mb-3"
                >
                  Creating Courses
                </h3>
                <p class="text-gray-600 dark:text-gray-400 mb-4">
                  Our course creation tools make it easy to build engaging
                  learning experiences. You can upload videos, create quizzes,
                  add assignments, and structure your content to maximize
                  student learning.
                </p>
                <div class="bg-gray-100 dark:bg-gray-700 rounded-lg p-4">
                  <h4 class="font-medium text-gray-900 dark:text-white mb-2">
                    Course Creation Steps:
                  </h4>
                  <ol
                    class="list-decimal pl-5 text-gray-600 dark:text-gray-400 space-y-1"
                  >
                    <li>Plan your course curriculum</li>
                    <li>Create video lessons and learning materials</li>
                    <li>Set up quizzes and assessments</li>
                    <li>Add assignments and projects</li>
                    <li>Submit your course for review</li>
                    <li>Publish and promote your course</li>
                  </ol>
                </div>
              </div>
            </div>
          </section>

          <!-- FAQ Section -->
          <section
            id="faq"
            class="bg-white dark:bg-gray-800 rounded-lg shadow-md p-8"
          >
            <h2 class="text-2xl font-bold text-gray-900 dark:text-white mb-6">
              Frequently Asked Questions
            </h2>

            <div class="space-y-4">
              <div
                v-for="(faq, index) in faqs"
                :key="index"
                class="border-b border-gray-200 dark:border-gray-700 pb-4 last:border-0"
              >
                <button
                  @click="toggleFaq(index)"
                  class="flex items-center justify-between w-full text-left py-2 text-gray-900 dark:text-white font-medium"
                >
                  <span>{{ faq.question }}</span>
                  <svg
                    class="w-5 h-5 transition-transform duration-300"
                    :class="{ 'rotate-180': faq.open }"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </button>
                <div
                  v-if="faq.open"
                  class="mt-2 text-gray-600 dark:text-gray-400"
                >
                  {{ faq.answer }}
                </div>
              </div>
            </div>
          </section>
        </main>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: "docs",
  data() {
    return {
      darkMode: false,
      searchQuery: "",
      sidebarSections: [
        {
          title: "Getting Started",
          open: true,
          items: [
            "Creating an Account",
            "Navigating the Dashboard",
            "Finding Courses",
          ],
        },
        {
          title: "Course Management",
          open: true,
          items: [
            "Enrolling in Courses",
            "Tracking Progress",
            "Completing Courses",
          ],
        },
        {
          title: "Instructor Guides",
          open: true,
          items: [
            "Becoming an Instructor",
            "Creating Courses",
            "Managing Students",
          ],
        },
        {
          title: "Account Settings",
          open: false,
          items: [
            "Profile Management",
            "Notification Settings",
            "Billing Information",
          ],
        },
        {
          title: "Troubleshooting",
          open: false,
          items: ["Technical Issues", "Payment Problems", "Account Access"],
        },
      ],
      faqs: [
        {
          question: "How do I reset my password?",
          answer:
            'To reset your password, click on the "Forgot Password" link on the login page. Enter your email address and we\'ll send you instructions to reset your password.',
          open: false,
        },
        {
          question: "Can I download course materials for offline use?",
          answer:
            "Yes, many courses offer downloadable materials. Look for the download icon next to resources in the course content. Note that not all materials may be available for download due to copyright restrictions.",
          open: false,
        },
        {
          question: "How do I get a certificate after completing a course?",
          answer:
            'After completing all course requirements (usually watching all videos and passing assessments), your certificate will be automatically generated. You can download it from your dashboard in the "Completed Courses" section.',
          open: false,
        },
        {
          question: "What payment methods do you accept?",
          answer:
            "We accept all major credit cards, PayPal, and in some regions, bank transfers. All payments are processed securely through our encrypted payment system.",
          open: false,
        },
        {
          question: "Can I get a refund if I'm not satisfied with a course?",
          answer:
            "Yes, we offer a 30-day money-back guarantee for all courses. If you're not satisfied with your purchase, contact our support team within 30 days of enrollment for a full refund.",
          open: false,
        },
      ],
    };
  },
  methods: {
    toggleDarkMode() {
      this.darkMode = !this.darkMode;
      if (this.darkMode) {
        document.documentElement.classList.add("dark");
      } else {
        document.documentElement.classList.remove("dark");
      }
    },
    toggleSection(section) {
      section.open = !section.open;
    },
    toggleFaq(index) {
      this.faqs[index].open = !this.faqs[index].open;
    },
    scrollTo(item) {
      // Simplified implementation - in a real app, you'd want to use proper IDs and smooth scrolling
      console.log(`Scroll to: ${item}`);
    },
  },
  mounted() {
    // Check for dark mode preference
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
  },
};
</script>

<style>
.rotate-90 {
  transform: rotate(90deg);
}
.rotate-180 {
  transform: rotate(180deg);
}
</style>
