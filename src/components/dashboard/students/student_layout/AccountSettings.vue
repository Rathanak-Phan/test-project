<template>
    <div class="p-6 bg-gray-100 dark:bg-gray-900 text-gray-800 dark:text-white">
      <div class="mb-8">
        <h1 class="text-2xl font-semibold">Account Settings</h1>
        <p class="mt-2 text-lg">Manage your account details and preferences.</p>
      </div>
  
      <!-- Account Information -->
      <div class="mb-8">
        <h2 class="text-xl font-semibold mb-4">Personal Information</h2>
        <div class="bg-white dark:bg-gray-800 p-6 rounded-lg shadow">
          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label for="firstName" class="block text-sm font-medium text-gray-700 dark:text-gray-300">First Name</label>
              <input
                v-model="form.firstName"
                id="firstName"
                type="text"
                class="mt-1 block w-full rounded-md border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-800 dark:text-white focus:border-blue-500 focus:ring-blue-500"
                placeholder="Enter your first name"
              />
            </div>
            <div>
              <label for="lastName" class="block text-sm font-medium text-gray-700 dark:text-gray-300">Last Name</label>
              <input
                v-model="form.lastName"
                id="lastName"
                type="text"
                class="mt-1 block w-full rounded-md border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-800 dark:text-white focus:border-blue-500 focus:ring-blue-500"
                placeholder="Enter your last name"
              />
            </div>
            <div>
              <label for="email" class="block text-sm font-medium text-gray-700 dark:text-gray-300">Email</label>
              <input
                v-model="form.email"
                id="email"
                type="email"
                class="mt-1 block w-full rounded-md border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-800 dark:text-white focus:border-blue-500 focus:ring-blue-500"
                placeholder="Enter your email"
              />
            </div>
            <div>
              <label for="profilePicture" class="block text-sm font-medium text-gray-700 dark:text-gray-300">Profile Picture URL</label>
              <input
                v-model="form.profilePicture"
                id="profilePicture"
                type="text"
                class="mt-1 block w-full rounded-md border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-800 dark:text-white focus:border-blue-500 focus:ring-blue-500"
                placeholder="Enter profile picture URL"
              />
            </div>
          </div>
          <div v-if="profileError" class="mt-4 text-red-600 dark:text-red-400 text-sm">{{ profileError }}</div>
          <div class="mt-6">
            <button
              @click="updateProfile"
              class="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
              :disabled="isProfileUpdating"
            >
              {{ isProfileUpdating ? 'Updating...' : 'Update Profile' }}
            </button>
          </div>
        </div>
      </div>
  
      <!-- Password Change -->
      <div class="mb-8">
        <h2 class="text-xl font-semibold mb-4">Change Password</h2>
        <div class="bg-white dark:bg-gray-800 p-6 rounded-lg shadow">
          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label for="currentPassword" class="block text-sm font-medium text-gray-700 dark:text-gray-300">Current Password</label>
              <input
                v-model="password.current"
                id="currentPassword"
                type="password"
                class="mt-1 block w-full rounded-md border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-800 dark:text-white focus:border-blue-500 focus:ring-blue-500"
                placeholder="Enter current password"
              />
            </div>
            <div>
              <label for="newPassword" class="block text-sm font-medium text-gray-700 dark:text-gray-300">New Password</label>
              <input
                v-model="password.new"
                id="newPassword"
                type="password"
                class="mt-1 block w-full rounded-md border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-800 dark:text-white focus:border-blue-500 focus:ring-blue-500"
                placeholder="Enter new password"
              />
            </div>
            <div>
              <label for="confirmPassword" class="block text-sm font-medium text-gray-700 dark:text-gray-300">Confirm New Password</label>
              <input
                v-model="password.confirm"
                id="confirmPassword"
                type="password"
                class="mt-1 block w-full rounded-md border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-800 dark:text-white focus:border-blue-500 focus:ring-blue-500"
                placeholder="Confirm new password"
              />
            </div>
          </div>
          <div v-if="passwordError" class="mt-4 text-red-600 dark:text-red-400 text-sm">{{ passwordError }}</div>
          <div class="mt-6">
            <button
              @click="changePassword"
              class="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
              :disabled="isPasswordUpdating"
            >
              {{ isPasswordUpdating ? 'Updating...' : 'Change Password' }}
            </button>
          </div>
        </div>
      </div>
  
      <!-- Preferences -->
      <div class="mb-8">
        <h2 class="text-xl font-semibold mb-4">Preferences</h2>
        <div class="bg-white dark:bg-gray-800 p-6 rounded-lg shadow">
          <!-- Theme -->
          <div class="flex items-center justify-between mb-6">
            <div>
              <h3 class="text-lg font-medium">Theme</h3>
              <p class="text-sm text-gray-500 dark:text-gray-400">Choose your preferred theme.</p>
            </div>
            <div class="flex gap-4">
              <button
                @click="setTheme('light')"
                class="px-4 py-2 rounded-lg"
                :class="preferences.theme === 'light' ? 'bg-blue-600 text-white' : 'bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-white'"
              >
                Light
              </button>
              <button
                @click="setTheme('dark')"
                class="px-4 py-2 rounded-lg"
                :class="preferences.theme === 'dark' ? 'bg-blue-600 text-white' : 'bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-white'"
              >
                Dark
              </button>
            </div>
          </div>
          <!-- Notifications -->
          <div class="mb-6">
            <h3 class="text-lg font-medium">Notifications</h3>
            <p class="text-sm text-gray-500 dark:text-gray-400">Manage your notification preferences.</p>
            <div class="mt-4 flex flex-col gap-4">
              <label class="flex items-center">
                <input
                  v-model="form.preferences.notifications.email"
                  type="checkbox"
                  class="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 dark:border-gray-600 rounded"
                />
                <span class="ml-2 text-sm text-gray-700 dark:text-gray-300">Email Notifications</span>
              </label>
              <label class="flex items-center">
                <input
                  v-model="form.preferences.notifications.push"
                  type="checkbox"
                  class="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 dark:border-gray-600 rounded"
                />
                <span class="ml-2 text-sm text-gray-700 dark:text-gray-300">Push Notifications</span>
              </label>
            </div>
          </div>
          <!-- Language -->
          <div>
            <h3 class="text-lg font-medium">Language</h3>
            <p class="text-sm text-gray-500 dark:text-gray-400">Select your preferred language.</p>
            <select
              v-model="form.preferences.language"
              class="mt-2 block w-full rounded-md border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-800 dark:text-white focus:border-blue-500 focus:ring-blue-500"
            >
              <option value="en">English</option>
              <option value="es">Spanish</option>
              <option value="fr">French</option>
            </select>
          </div>
          <div class="mt-6">
            <button
              @click="updatePreferences"
              class="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
              :disabled="isPreferencesUpdating"
            >
              {{ isPreferencesUpdating ? 'Updating...' : 'Update Preferences' }}
            </button>
          </div>
        </div>
      </div>
  
      <!-- Quick Actions -->
      <div>
        <h2 class="text-xl font-semibold mb-4">Quick Actions</h2>
        <div class="flex flex-col sm:flex-row gap-4">
          <button
            class="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
            @click="router.push('/dashboard')"
          >
            Back to Dashboard
          </button>
        </div>
      </div>
    </div>
  </template>
  
  <script setup>
  import { ref, computed, reactive } from 'vue';
  import { useRouter } from 'vue-router';
  import { useUserStore } from '../../../../store/User.js';
  
  const userStore = useUserStore();
  const router = useRouter();
  
  // Reactive form data synced with user store
  const form = reactive({
    firstName: userStore.user.firstName,
    lastName: userStore.user.lastName,
    email: userStore.user.email,
    profilePicture: userStore.user.profilePicture,
    preferences: {
      notifications: { ...userStore.preferences.notifications },
      language: userStore.preferences.language
    }
  });
  
  const password = ref({
    current: '',
    new: '',
    confirm: ''
  });
  
  const profileError = ref('');
  const passwordError = ref('');
  const isProfileUpdating = ref(false);
  const isPasswordUpdating = ref(false);
  const isPreferencesUpdating = ref(false);
  
  const preferences = computed(() => userStore.preferences);
  
  // Update profile
  const updateProfile = async () => {
    if (!form.firstName || !form.lastName || !form.email) {
      profileError.value = 'All fields are required.';
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      profileError.value = 'Please enter a valid email address.';
      return;
    }
  
    isProfileUpdating.value = true;
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      userStore.updateProfile({
        firstName: form.firstName,
        lastName: form.lastName,
        email: form.email,
        profilePicture: form.profilePicture
      });
      profileError.value = '';
      alert('Profile updated successfully!');
    } catch (error) {
      profileError.value = 'Failed to update profile.';
    } finally {
      isProfileUpdating.value = false;
    }
  };
  
  // Change password
  const changePassword = async () => {
    if (password.value.new !== password.value.confirm) {
      passwordError.value = 'New password and confirmation do not match.';
      return;
    }
  
    isPasswordUpdating.value = true;
    try {
      await userStore.changePassword(password.value.current, password.value.new);
      passwordError.value = '';
      password.value = { current: '', new: '', confirm: '' };
      alert('Password changed successfully!');
    } catch (error) {
      passwordError.value = error;
    } finally {
      isPasswordUpdating.value = false;
    }
  };
  
  // Update preferences
  const updatePreferences = async () => {
    isPreferencesUpdating.value = true;
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      userStore.updatePreferences({
        notifications: form.preferences.notifications,
        language: form.preferences.language
      });
      alert('Preferences updated successfully!');
    } catch (error) {
      alert('Failed to update preferences.');
    } finally {
      isPreferencesUpdating.value = false;
    }
  };
  
  // Set theme
  const setTheme = (themeValue) => {
    userStore.setTheme(themeValue);
  };
  </script>
  
  <style scoped>
  input, select {
    transition: all 0.2s ease-in-out;
  }
  input:focus, select:focus {
    outline: none;
    border-color: #3b82f6;
    box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.3);
  }
  </style>  