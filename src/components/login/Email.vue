<template>
  <div class="flex items-center justify-center min-h-screen bg-gray-100 dark:bg-gray-900 px-4 sm:px-6 lg:px-8">
    <div class="grid grid-cols-1 md:grid-cols-2 lg:gap-20 md:gap-10 gap-8 max-w-6xl w-full">
      <!-- Platform Description -->
      <div class="bg-gray-200 dark:bg-gray-800 p-6 sm:p-8 rounded-lg shadow-sm text-center md:text-left">
        <div class="flex items-center justify-center md:justify-start mb-6">
          <img
            src="https://cdn.pixabay.com/photo/2025/03/31/21/30/italy-9505446_1280.jpg"
            alt="E-Learning"
            class="w-16 h-16 rounded-full shadow-lg mr-4"
          />
          <h1 class="text-3xl font-bold text-gray-800 dark:text-white">E-Learning Platform</h1>
        </div>
        <p class="text-gray-600 dark:text-gray-300">
          Welcome to our E-Learning Platform! We offer a wide range of courses and resources to help you grow in your field. Whether you're looking to upskill, change careers, or simply learn something new, we have the tools and support to help you succeed.
        </p>
        <img src="https://cdn.pixabay.com/photo/2025/04/30/00/51/purple-leaf-plum-9568184_1280.jpg" alt="" class="mt-6 rounded-lg shadow" />
      </div>

      <!-- Sign Up Form -->
      <div class="bg-gray-200 dark:bg-gray-800 p-6 sm:p-8 rounded-lg shadow-sm">
        <h2 class="text-2xl font-semibold text-center mb-6 text-gray-800 dark:text-white">Sign up with email</h2>

        <div class="space-y-4">
          <input
            type="text"
            v-model="fullName"
            placeholder="Full Name"
            class="w-full p-3 bg-blue-50 dark:bg-gray-700 text-gray-800 dark:text-white rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            :class="{ 'border-red-500': errors.fullName }"
          />
          <p v-if="errors.fullName" class="text-red-500 text-sm">{{ errors.fullName }}</p>

          <input
            type="email"
            v-model="email"
            placeholder="Email"
            class="w-full p-3 bg-blue-50 dark:bg-gray-700 text-gray-800 dark:text-white rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            :class="{ 'border-red-500': errors.email }"
          />
          <p v-if="errors.email" class="text-red-500 text-sm">{{ errors.email }}</p>

          <input
            type="password"
            v-model="password"
            placeholder="Password"
            class="w-full p-3 bg-blue-50 dark:bg-gray-700 text-gray-800 dark:text-white rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            :class="{ 'border-red-500': errors.password }"
          />
          <p v-if="errors.password" class="text-red-500 text-sm">{{ errors.password }}</p>

          <button
            @click="handleSubmit"
            :disabled="isSubmitting"
            class="w-full p-3 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition duration-200 flex items-center justify-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <rect width="20" height="16" x="2" y="4" rx="2" />
              <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
            </svg>
            <span>{{ isSubmitting ? 'Processing...' : 'Continue with email' }}</span>
          </button>
        </div>

        <!-- Divider -->
        <div class="my-6 flex items-center">
          <div class="flex-1 border-t border-gray-300 dark:border-gray-600"></div>
          <span class="px-4 text-sm text-gray-500 dark:text-gray-400">Sign up options</span>
          <div class="flex-1 border-t border-gray-300 dark:border-gray-600"></div>
        </div>

        <!-- Social Buttons -->
        <div class="flex justify-center space-x-6 mb-6">
          <!-- Google Button -->
          <router-link to="/log-in/with-google" aria-label="Log in with Google">
            <button class="flex items-center space-x-2 px-4 py-2 border border-gray-300 rounded-md hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500">
              <img src="https://www.google.com/favicon.ico" alt="Google" class="w-6 h-6" />
              <span class="text-sm font-medium text-gray-700">Google</span>
            </button>
          </router-link>

          <!-- Facebook Button -->
          <router-link to="/log-in/with-facebook" aria-label="Log in with Facebook"> 
            <button class="flex items-center space-x-2 px-4 py-2 border border-gray-300 rounded-md hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500" aria-label="Log in with Facebook">
              <img src="https://www.facebook.com/favicon.ico" alt="Facebook" class="w-6 h-6" />
              <span class="text-sm font-medium text-gray-700">Facebook</span>
            </button>
          </router-link>  

          <!-- GitHub Button -->
          <button class="flex items-center space-x-2 px-4 py-2 border border-gray-300 rounded-md hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500" aria-label="Log in with GitHub">
            <img src="https://cdn.simpleicons.org/github" alt="GitHub" class="w-6 h-6" />
            <span class="text-sm font-medium text-gray-700">GitHub</span>
          </button>
        </div>


        <!-- Terms and Existing Account -->
        <p class="text-center text-sm text-gray-600 dark:text-gray-400">
          By signing up, you agree to our
          <a href="#" class="text-blue-500 hover:underline">Terms of Use</a> and
          <a href="#" class="text-blue-500 hover:underline">Privacy Policy</a>
        </p>

        <p class="mt-6 text-center text-gray-700 dark:text-gray-300">
          If you haven't an account?
          <router-link to="sign-up" class="text-blue-500 hover:underline ml-1">register</router-link>
        </p>
      </div>
    </div>
  </div>
</template>

<script>
import router from '../../router/index.js';
import { useUserStore } from '../../store/User.js'; // Assuming the store is in @/stores/user.js

export default {
  name: 'SignUpForm',
  data() {
    return {
      fullName: '',
      email: '',
      password: '',
      errors: {
        fullName: '',
        email: '',
        password: ''
      },
      isSubmitting: false
    };
  },
  setup() {
    const userStore = useUserStore();
    return { userStore };
  },
  methods: {
    validateForm() {
      this.errors = {
        fullName: '',
        email: '',
        password: ''
      };
      
      let isValid = true;

      if (!this.fullName.trim()) {
        this.errors.fullName = 'Full name is required';
        isValid = false;
      }

      if (!this.email.trim()) {
        this.errors.email = 'Email is required';
        isValid = false;
      } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(this.email)) {
        this.errors.email = 'Please enter a valid email';
        isValid = false;
      }

      if (!this.password) {
        this.errors.password = 'Password is required';
        isValid = false;
      } else if (this.password.length < 8) {
        this.errors.password = 'Password must be at least 8 characters';
        isValid = false;
      }

      return isValid;
    },
    async handleSubmit() {
      if (!this.validateForm()) return;

      this.isSubmitting = true;

      try {
        const [firstName, ...lastNameParts] = this.fullName.trim().split(' ');
        const lastName = lastNameParts.join(' ') || 'Unknown';

        await this.userStore.updateProfile({
          id: Math.floor(Math.random() * 10000), // Generate random ID for demo
          firstName,
          lastName,
          email: this.email,
          joinedDate: new Date().toISOString().split('T')[0]
        });

        // Attempt to set password
        await this.userStore.changePassword('', this.password);

        // Reset form
        this.fullName = '';
        this.email = '';
        this.password = '';
        
        // In a real app, you might redirect or show a success message
        console.log('User registered successfully');
      } catch (error) {
        console.error('Registration failed:', error);
        this.errors.password = error.message || 'Registration failed';
      } finally {
        this.isSubmitting = false;
      }
    }
  }
};
</script>