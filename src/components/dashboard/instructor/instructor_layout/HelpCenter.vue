<template>
  <div class="min-h-screen bg-gray-50 dark:bg-gray-800">
    <!-- Hero Section -->
    <section
      class="bg-gradient-to-r from-blue-600 to-blue-700 text-white py-16 px-6 dark:from-blue-900 dark:to-blue-950"
    >
      <div class="max-w-6xl mx-auto text-center">
        <h1 class="text-4xl font-bold mb-6">Help Center</h1>
        <p class="text-xl mb-8 max-w-3xl mx-auto opacity-90 dark:opacity-80">
          Find answers to your questions or get in touch with our support team.
        </p>
        <div class="max-w-2xl mx-auto relative">
          <input
            type="text"
            placeholder="Search help articles..."
            class="w-full px-6 py-4 rounded-lg text-gray-100 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button
            class="absolute right-2 top-2 bg-blue-800 text-white px-4 py-2 rounded-md hover:bg-blue-900 transition-colors dark:bg-blue-900 dark:hover:bg-blue-950"
          >
            Search
          </button>
        </div>
      </div>
    </section>

    <!-- Help Categories Section -->
    <section class="py-16 px-6 bg-white dark:bg-gray-800">
      <div class="max-w-6xl mx-auto">
        <h2 class="text-3xl font-bold text-gray-800 mb-12 text-center dark:text-white">
          How can we help you today?
        </h2>
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <!-- Category Card 1 -->
          <div
            class="bg-gray-50 rounded-lg p-8 shadow-sm hover:shadow-md transition-shadow dark:bg-gray-700"
          >
            <div
              class="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-6 dark:bg-blue-900/30"
            >
              <span class="text-blue-600 text-2xl dark:text-blue-400">📚</span>
            </div>
            <h3 class="text-xl font-semibold mb-3 text-gray-800 dark:text-white">
              Getting Started
            </h3>
            <p class="text-gray-600 mb-4 dark:text-gray-300">
              Learn how to set up your account and make the most of our platform.
            </p>
            <a
              href="#"
              class="text-blue-600 font-medium hover:text-blue-800 transition-colors dark:text-blue-400 dark:hover:text-blue-300"
              >View articles →</a
            >
          </div>

          <!-- Category Card 2 -->
          <div
            class="bg-gray-50 rounded-lg p-8 shadow-sm hover:shadow-md transition-shadow dark:bg-gray-700"
          >
            <div
              class="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-6 dark:bg-green-900/30"
            >
              <span class="text-green-600 text-2xl dark:text-green-400">💻</span>
            </div>
            <h3 class="text-xl font-semibold mb-3 text-gray-800 dark:text-white">
              Technical Support
            </h3>
            <p class="text-gray-600 mb-4 dark:text-gray-300">
              Troubleshoot technical issues and system requirements.
            </p>
            <a
              href="#"
              class="text-blue-600 font-medium hover:text-blue-800 transition-colors dark:text-blue-400 dark:hover:text-blue-300"
              >View articles →</a
            >
          </div>

          <!-- Category Card 3 -->
          <div
            class="bg-gray-50 rounded-lg p-8 shadow-sm hover:shadow-md transition-shadow dark:bg-gray-700"
          >
            <div
              class="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mb-6 dark:bg-purple-900/30"
            >
              <span class="text-purple-600 text-2xl dark:text-purple-400">💰</span>
            </div>
            <h3 class="text-xl font-semibold mb-3 text-gray-800 dark:text-white">
              Billing & Payments
            </h3>
            <p class="text-gray-600 mb-4 dark:text-gray-300">
              Questions about subscriptions, invoices, and payment methods.
            </p>
            <a
              href="#"
              class="text-blue-600 font-medium hover:text-blue-800 transition-colors dark:text-blue-400 dark:hover:text-blue-300"
              >View articles →</a
            >
          </div>
        </div>
      </div>
    </section>

    <!-- FAQ Section -->
    <section class="py-16 px-6 bg-gray-100 dark:bg-gray-900">
      <div class="max-w-6xl mx-auto">
        <h2 class="text-3xl font-bold text-gray-800 mb-12 text-center dark:text-white">
          Frequently Asked Questions
        </h2>
        <div class="space-y-4 max-w-4xl mx-auto">
          <!-- FAQ Item 1 -->
          <div class="bg-white rounded-lg shadow-sm overflow-hidden dark:bg-gray-700">
            <button
              class="w-full flex justify-between items-center p-6 text-left focus:outline-none"
            >
              <span class="text-lg font-medium text-gray-800 dark:text-white"
                >How do I reset my password?</span
              >
              <span class="text-blue-600 text-xl dark:text-blue-400">+</span>
            </button>
            <div class="px-6 pb-6 pt-0 text-gray-600 dark:text-gray-300">
              <p>
                To reset your password, go to the login page and click on "Forgot password". Enter
                your email address and we'll send you a link to reset your password.
              </p>
            </div>
          </div>

          <!-- FAQ Item 2 -->
          <div class="bg-white rounded-lg shadow-sm overflow-hidden dark:bg-gray-700">
            <button
              class="w-full flex justify-between items-center p-6 text-left focus:outline-none"
            >
              <span class="text-lg font-medium text-gray-800 dark:text-white"
                >What are the system requirements?</span
              >
              <span class="text-blue-600 text-xl dark:text-blue-400">+</span>
            </button>
            <div class="px-6 pb-6 pt-0 text-gray-600 dark:text-gray-300">
              <p>
                Our platform works on most modern browsers including Chrome, Firefox, Safari, and
                Edge. For the best experience, we recommend using the latest version of Chrome.
              </p>
            </div>
          </div>

          <!-- FAQ Item 3 -->
          <div class="bg-white rounded-lg shadow-sm overflow-hidden dark:bg-gray-700">
            <button
              class="w-full flex justify-between items-center p-6 text-left focus:outline-none"
            >
              <span class="text-lg font-medium text-gray-800 dark:text-white"
                >How do I cancel my subscription?</span
              >
              <span class="text-blue-600 text-xl dark:text-blue-400">+</span>
            </button>
            <div class="px-6 pb-6 pt-0 text-gray-600 dark:text-gray-300">
              <p>
                You can cancel your subscription at any time from your account settings. Navigate to
                "Billing" and select "Cancel Subscription". You'll continue to have access until the
                end of your billing period.
              </p>
            </div>
          </div>

          <!-- FAQ Item 4 -->
          <div class="bg-white rounded-lg shadow-sm overflow-hidden dark:bg-gray-700">
            <button
              class="w-full flex justify-between items-center p-6 text-left focus:outline-none"
            >
              <span class="text-lg font-medium text-gray-800 dark:text-white"
                >Is there a mobile app available?</span
              >
              <span class="text-blue-600 text-xl dark:text-blue-400">+</span>
            </button>
            <div class="px-6 pb-6 pt-0 text-gray-600 dark:text-gray-300">
              <p>
                Yes! We have mobile apps available for both iOS and Android devices. You can download
                them from the App Store or Google Play Store.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Contact Section -->
    <section class="py-16 px-6 bg-white dark:bg-gray-800">
      <div class="max-w-6xl mx-auto">
        <div class="bg-blue-50 rounded-xl p-8 md:p-12 dark:bg-blue-900/20">
          <div class="md:flex items-center justify-between">
            <div class="md:w-1/2 mb-8 md:mb-0">
              <h2 class="text-3xl font-bold text-gray-800 mb-4 dark:text-white">
                Still need help?
              </h2>
              <p class="text-gray-600 mb-6 dark:text-gray-300">
                Our support team is here to help you with any questions or issues you might have.
              </p>
              <div class="space-y-4">
                <div class="flex items-center">
                  <div
                    class="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center mr-4 dark:bg-blue-800"
                  >
                    <span class="text-blue-600 dark:text-blue-400">✉️</span>
                  </div>
                  <div>
                    <p class="text-sm text-gray-500 dark:text-gray-400">Email us at</p>
                    <p class="font-medium text-gray-800 dark:text-white">
                      support@edutech.com
                    </p>
                  </div>
                </div>
                <div class="flex items-center">
                  <div
                    class="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center mr-4 dark:bg-blue-800"
                  >
                    <span class="text-blue-600 dark:text-blue-400">📞</span>
                  </div>
                  <div>
                    <p class="text-sm text-gray-500 dark:text-gray-400">Call us at</p>
                    <p class="font-medium text-gray-800 dark:text-white">+1 (555) 123-4567</p>
                  </div>
                </div>
              </div>
            </div>
            <div class="md:w-1/2 md:pl-12">
              <form class="space-y-4">
                <div>
                  <label for="name" class="block text-sm font-medium text-gray-700 mb-1 dark:text-gray-300"
                    >Your Name</label
                  >
                  <input
                    type="text"
                    id="name"
                    class="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                  />
                </div>
                <div>
                  <label for="email" class="block text-sm font-medium text-gray-700 mb-1 dark:text-gray-300"
                    >Email Address</label
                  >
                  <input
                    type="email"
                    id="email"
                    class="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                  />
                </div>
                <div>
                  <label for="message" class="block text-sm font-medium text-gray-700 mb-1 dark:text-gray-300"
                    >Message</label
                  >
                  <textarea
                    id="message"
                    rows="4"
                    class="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                  ></textarea>
                </div>
                <button
                  type="submit"
                  class="w-full bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors dark:bg-blue-700 dark:hover:bg-blue-800"
                >
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Resources Section -->
    <section class="py-16 px-6 bg-gray-100 dark:bg-gray-900">
      <div class="max-w-6xl mx-auto">
        <h2 class="text-3xl font-bold text-gray-800 mb-12 text-center dark:text-white">
          Additional Resources
        </h2>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
          <!-- Resource 1 -->
          <div class="bg-white rounded-lg overflow-hidden shadow-sm dark:bg-gray-700">
            <div class="h-48 bg-blue-100 flex items-center justify-center dark:bg-blue-900/30">
              <span class="text-5xl">📖</span>
            </div>
            <div class="p-6">
              <h3 class="text-xl font-semibold mb-3 text-gray-800 dark:text-white">
                Documentation
              </h3>
              <p class="text-gray-600 mb-4 dark:text-gray-300">
                Comprehensive guides and API documentation for developers.
              </p>
              <a
                href="#"
                class="text-blue-600 font-medium hover:text-blue-800 transition-colors dark:text-blue-400 dark:hover:text-blue-300"
                >View Docs →</a
              >
            </div>
          </div>

          <!-- Resource 2 -->
          <div class="bg-white rounded-lg overflow-hidden shadow-sm dark:bg-gray-700">
            <div class="h-48 bg-green-100 flex items-center justify-center dark:bg-green-900/30">
              <span class="text-5xl">🎥</span>
            </div>
            <div class="p-6">
              <h3 class="text-xl font-semibold mb-3 text-gray-800 dark:text-white">
                Video Tutorials
              </h3>
              <p class="text-gray-600 mb-4 dark:text-gray-300">
                Step-by-step video guides to help you get started quickly.
              </p>
              <a
                href="#"
                class="text-blue-600 font-medium hover:text-blue-800 transition-colors dark:text-blue-400 dark:hover:text-blue-300"
                >Watch Videos →</a
              >
            </div>
          </div>

          <!-- Resource 3 -->
          <div class="bg-white rounded-lg overflow-hidden shadow-sm dark:bg-gray-700">
            <div class="h-48 bg-purple-100 flex items-center justify-center dark:bg-purple-900/30">
              <span class="text-5xl">💡</span>
            </div>
            <div class="p-6">
              <h3 class="text-xl font-semibold mb-3 text-gray-800 dark:text-white">
                Community Forum
              </h3>
              <p class="text-gray-600 mb-4 dark:text-gray-300">
                Connect with other users and get answers from the community.
              </p>
              <a
                href="#"
                class="text-blue-600 font-medium hover:text-blue-800 transition-colors dark:text-blue-400 dark:hover:text-blue-300"
                >Join Forum →</a
              >
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Footer -->
    <footer class="bg-blue-900 text-white py-12 px-6 dark:bg-blue-950">
      <div class="max-w-6xl mx-auto">
        <div class="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 class="text-lg font-semibold mb-4">Product</h3>
            <ul class="space-y-2">
              <li><a href="#" class="hover:underline">Features</a></li>
              <li><a href="#" class="hover:underline">Pricing</a></li>
              <li><a href="#" class="hover:underline">Updates</a></li>
              <li><a href="#" class="hover:underline">Roadmap</a></li>
            </ul>
          </div>
          <div>
            <h3 class="text-lg font-semibold mb-4">Support</h3>
            <ul class="space-y-2">
              <li><a href="#" class="hover:underline">Help Center</a></li>
              <li><a href="#" class="hover:underline">Tutorials</a></li>
              <li><a href="#" class="hover:underline">API Status</a></li>
              <li><a href="#" class="hover:underline">Contact Us</a></li>
            </ul>
          </div>
          <div>
            <h3 class="text-lg font-semibold mb-4">Company</h3>
            <ul class="space-y-2">
              <li><a href="#" class="hover:underline">About</a></li>
              <li><a href="#" class="hover:underline">Careers</a></li>
              <li><a href="#" class="hover:underline">Privacy</a></li>
              <li><a href="#" class="hover:underline">Terms</a></li>
            </ul>
          </div>
          <div>
            <h3 class="text-lg font-semibold mb-4">Connect</h3>
            <div class="flex space-x-4">
              <a href="#" class="w-10 h-10 bg-blue-800 rounded-full flex items-center justify-center hover:bg-blue-700 transition-colors dark:bg-blue-900 dark:hover:bg-blue-800">
                <span class="text-lg">📘</span>
              </a>
              <a href="#" class="w-10 h-10 bg-blue-800 rounded-full flex items-center justify-center hover:bg-blue-700 transition-colors dark:bg-blue-900 dark:hover:bg-blue-800">
                <span class="text-lg">🐦</span>
              </a>
              <a href="#" class="w-10 h-10 bg-blue-800 rounded-full flex items-center justify-center hover:bg-blue-700 transition-colors dark:bg-blue-900 dark:hover:bg-blue-800">
                <span class="text-lg">📸</span>
              </a>
              <a href="#" class="w-10 h-10 bg-blue-800 rounded-full flex items-center justify-center hover:bg-blue-700 transition-colors dark:bg-blue-900 dark:hover:bg-blue-800">
                <span class="text-lg">🎬</span>
              </a>
            </div>
            <p class="mt-6 text-sm text-blue-200 dark:text-blue-300">
              © 2023 EduTech. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  </div>
</template>

<script setup lang="ts">
// Component logic can be added here if needed
</script>

<style scoped>
/* Additional custom styles if needed */
</style>