<template>
  <div class="min-h-screen flex items-center justify-center bg-gray-100 dark:bg-gray-900 px-4">
    <div class="bg-white dark:bg-gray-800 w-full max-w-md rounded-lg shadow border border-gray-300 dark:border-gray-600">
      <!-- Header -->
      <div class="p-6 border-b border-gray-200 dark:border-gray-600 text-center">
        <h2 class="text-2xl font-bold text-gray-800 dark:text-white">Create Your E-edu Account</h2>
        <p class="text-sm text-gray-600 dark:text-gray-400 mt-2">Join now to access online courses and track your learning progress.</p>
      </div>

      <!-- Form -->
      <div class="p-6">
        <form @submit.prevent="registerUser">
          <div class="mb-4">
            <label class="block text-sm text-gray-700 dark:text-gray-300 mb-1">Full Name</label>
            <input type="text" v-model="name" class="w-full px-4 py-2 rounded border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white" required>
          </div>
          <div class="mb-4">
            <label class="block text-sm text-gray-700 dark:text-gray-300 mb-1">Email</label>
            <input type="email" v-model="email" class="w-full px-4 py-2 rounded border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white" required>
          </div>
          <div class="mb-4">
            <label class="block text-sm text-gray-700 dark:text-gray-300 mb-1">Password</label>
            <input type="password" v-model="password" class="w-full px-4 py-2 rounded border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white" required>
          </div>
          <div class="mb-6">
            <label class="block text-sm text-gray-700 dark:text-gray-300 mb-1">Confirm Password</label>
            <input type="password" v-model="confirmPassword" class="w-full px-4 py-2 rounded border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white" required>
          </div>

          <!-- Submit Button -->
          <button type="submit" class="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded">
            Register
          </button>
        </form>

        <!-- Already Have Account -->
        <p class="text-sm text-gray-600 dark:text-gray-400 mt-4 text-center">
            Already have an account?
            <router-link
                to="/log-in"
                class="text-blue-600 dark:text-blue-400 hover:underline"
            >
                Log in
            </router-link>
        </p>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  data() {
    return {
      name: '',
      email: '',
      password: '',
      confirmPassword: ''
    }
  },
  methods: {
    registerUser() {
      if (this.password !== this.confirmPassword) {
        alert('Passwords do not match!');
        return;
      }
      // Simulate register API call
      console.log('Registering user:', {
        name: this.name,
        email: this.email
      });
      // Navigate to dashboard or login
    }
  }
}
</script>
