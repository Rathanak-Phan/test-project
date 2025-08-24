<template>
  <div class="min-h-screen bg-gray-50 dark:bg-gray-900">
    <!-- Header Section -->
    <div class="bg-white dark:bg-gray-800 shadow-sm border-b dark:border-gray-700">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex justify-between items-center py-6">
          <div>
            <h1 class="text-3xl font-bold text-gray-900 dark:text-white">Settings</h1>
            <p class="text-gray-600 dark:text-gray-300 mt-1">Manage your account preferences</p>
          </div>
        </div>
      </div>
    </div>

    <!-- Main Content -->
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div class="flex flex-col md:flex-row gap-8">
        <!-- Sidebar Navigation -->
        <div class="w-full md:w-64 flex-shrink-0">
          <nav class="space-y-1">
            <button
              v-for="tab in tabs"
              :key="tab.id"
              @click="activeTab = tab.id"
              :class="[
                'w-full text-left px-4 py-3 rounded-lg font-medium transition-colors',
                activeTab === tab.id
                  ? 'bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400'
                  : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700',
              ]"
            >
              <div class="flex items-center">
                <component :is="tab.icon" class="w-5 h-5 mr-3" />
                {{ tab.name }}
              </div>
            </button>
          </nav>
        </div>

        <!-- Content Area -->
        <div class="flex-1">
          <!-- Profile Settings -->
          <div v-if="activeTab === 'profile'" class="bg-white dark:bg-gray-800 rounded-lg shadow overflow-hidden border dark:border-gray-700">
            <div class="px-6 py-5 border-b dark:border-gray-700">
              <h2 class="text-lg font-bold text-gray-900 dark:text-white">Profile Settings</h2>
              <p class="text-sm text-gray-500 dark:text-gray-400 mt-1">
                Update your personal information and profile picture
              </p>
            </div>
            <div class="p-6">
              <form @submit.prevent="saveProfile">
                <div class="space-y-6">
                  <div class="flex flex-col sm:flex-row gap-6">
                    <div class="flex-shrink-0">
                      <div class="relative group">
                        <img
                          class="w-32 h-32 rounded-full object-cover"
                          :src="user.avatar || 'https://randomuser.me/api/portraits/men/1.jpg'"
                          alt="Profile picture"
                        />
                        <div class="absolute inset-0 bg-black bg-opacity-30 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                          <button
                            type="button"
                            @click="openFileInput('avatar')"
                            class="p-2 bg-white bg-opacity-80 rounded-full text-gray-800 hover:bg-opacity-100"
                          >
                            <PencilIcon class="w-5 h-5" />
                          </button>
                        </div>
                      </div>
                      <input
                        ref="avatarInput"
                        type="file"
                        accept="image/*"
                        class="hidden"
                        @change="handleAvatarUpload"
                      />
                    </div>
                    <div class="flex-1 space-y-6">
                      <div>
                        <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Full Name</label>
                        <input
                          v-model="user.name"
                          type="text"
                          class="w-full border border-gray-300 dark:border-gray-600 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
                          placeholder="Your name"
                        />
                      </div>
                      <div>
                        <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Bio</label>
                        <textarea
                          v-model="user.bio"
                          rows="3"
                          class="w-full border border-gray-300 dark:border-gray-600 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
                          placeholder="Tell us about yourself"
                        ></textarea>
                      </div>
                    </div>
                  </div>

                  <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Email</label>
                      <input
                        v-model="user.email"
                        type="email"
                        class="w-full border border-gray-300 dark:border-gray-600 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
                        placeholder="your@email.com"
                      />
                    </div>
                    <div>
                      <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Phone Number</label>
                      <input
                        v-model="user.phone"
                        type="tel"
                        class="w-full border border-gray-300 dark:border-gray-600 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
                        placeholder="+1 (555) 000-0000"
                      />
                    </div>
                  </div>

                  <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Location</label>
                      <input
                        v-model="user.location"
                        type="text"
                        class="w-full border border-gray-300 dark:border-gray-600 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
                        placeholder="City, Country"
                      />
                    </div>
                    <div>
                      <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Website</label>
                      <input
                        v-model="user.website"
                        type="url"
                        class="w-full border border-gray-300 dark:border-gray-600 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
                        placeholder="https://example.com"
                      />
                    </div>
                  </div>

                  <div class="flex justify-end pt-4">
                    <button
                      type="button"
                      @click="resetProfile"
                      class="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors mr-3"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      class="px-4 py-2 bg-blue-600 dark:bg-blue-700 text-white rounded-lg hover:bg-blue-700 dark:hover:bg-blue-800 transition-colors"
                    >
                      Save Changes
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </div>

          <!-- Account & Security -->
          <div v-if="activeTab === 'security'" class="bg-white dark:bg-gray-800 rounded-lg shadow overflow-hidden border dark:border-gray-700">
            <div class="px-6 py-5 border-b dark:border-gray-700">
              <h2 class="text-lg font-bold text-gray-900 dark:text-white">Account & Security</h2>
              <p class="text-sm text-gray-500 dark:text-gray-400 mt-1">
                Manage your password, security settings, and account connections
              </p>
            </div>
            <div class="divide-y divide-gray-200 dark:divide-gray-700">
              <!-- Password Update -->
              <div class="p-6">
                <div class="flex justify-between items-center">
                  <div>
                    <h3 class="font-medium text-gray-900 dark:text-white">Password</h3>
                    <p class="text-sm text-gray-500 dark:text-gray-400 mt-1">
                      Last changed {{ formatTimeAgo(new Date(Date.now() - 86400000 * 30)) }}
                    </p>
                  </div>
                  <button
                    @click="showPasswordModal = true"
                    class="text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 text-sm font-medium"
                  >
                    Change
                  </button>
                </div>
              </div>

              <!-- Two-Factor Authentication -->
              <div class="p-6">
                <div class="flex justify-between items-center">
                  <div>
                    <h3 class="font-medium text-gray-900 dark:text-white">Two-Factor Authentication</h3>
                    <p class="text-sm text-gray-500 dark:text-gray-400 mt-1">
                      Add an extra layer of security to your account
                    </p>
                  </div>
                  <Switch
                    v-model="twoFactorEnabled"
                    :class="[
                      twoFactorEnabled ? 'bg-blue-600' : 'bg-gray-200 dark:bg-gray-600',
                      'relative inline-flex flex-shrink-0 h-6 w-11 border-2 border-transparent rounded-full cursor-pointer transition-colors ease-in-out duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500',
                    ]"
                  >
                    <span
                      aria-hidden="true"
                      :class="[
                        twoFactorEnabled ? 'translate-x-5' : 'translate-x-0',
                        'pointer-events-none inline-block h-5 w-5 rounded-full bg-white shadow transform ring-0 transition ease-in-out duration-200',
                      ]"
                    />
                  </Switch>
                </div>
              </div>

              <!-- Connected Accounts -->
              <div class="p-6">
                <h3 class="font-medium text-gray-900 dark:text-white mb-4">Connected Accounts</h3>
                <div class="space-y-4">
                  <div
                    v-for="account in connectedAccounts"
                    :key="account.provider"
                    class="flex items-center justify-between"
                  >
                    <div class="flex items-center">
                      <div
                        class="w-10 h-10 rounded-full flex items-center justify-center"
                        :class="account.bgColor"
                      >
                        <component :is="account.icon" class="w-5 h-5 text-white" />
                      </div>
                      <div class="ml-4">
                        <p class="text-sm font-medium text-gray-900 dark:text-white">
                          {{ account.name }}
                        </p>
                        <p class="text-sm text-gray-500 dark:text-gray-400">
                          {{ account.connected ? 'Connected' : 'Not connected' }}
                        </p>
                      </div>
                    </div>
                    <button
                      @click="toggleAccountConnection(account.provider)"
                      class="text-sm font-medium"
                      :class="account.connected ? 'text-red-600 dark:text-red-400 hover:text-red-800 dark:hover:text-red-300' : 'text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300'"
                    >
                      {{ account.connected ? 'Disconnect' : 'Connect' }}
                    </button>
                  </div>
                </div>
              </div>

              <!-- Account Deletion -->
              <div class="p-6 bg-red-50 dark:bg-red-900/10">
                <h3 class="font-medium text-gray-900 dark:text-white mb-2">Delete Account</h3>
                <p class="text-sm text-gray-500 dark:text-gray-400 mb-4">
                  Permanently delete your account and all associated data
                </p>
                <button
                  @click="showDeleteModal = true"
                  class="text-red-600 dark:text-red-400 hover:text-red-800 dark:hover:text-red-300 text-sm font-medium"
                >
                  Delete account...
                </button>
              </div>
            </div>
          </div>

          <!-- Language & Theme -->
          <div v-if="activeTab === 'appearance'" class="bg-white dark:bg-gray-800 rounded-lg shadow overflow-hidden border dark:border-gray-700">
            <div class="px-6 py-5 border-b dark:border-gray-700">
              <h2 class="text-lg font-bold text-gray-900 dark:text-white">Language & Theme</h2>
              <p class="text-sm text-gray-500 dark:text-gray-400 mt-1">
                Customize your language and appearance preferences
              </p>
            </div>
            <div class="divide-y divide-gray-200 dark:divide-gray-700">
              <!-- Language Selection -->
              <div class="p-6">
                <h3 class="font-medium text-gray-900 dark:text-white mb-4">Language</h3>
                <div class="grid grid-cols-2 md:grid-cols-3 gap-4">
                  <button
                    v-for="lang in languages"
                    :key="lang.code"
                    @click="selectedLanguage = lang.code"
                    :class="[
                      'px-4 py-3 border rounded-lg text-left transition-colors',
                      selectedLanguage === lang.code
                        ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20'
                        : 'border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700',
                    ]"
                  >
                    <div class="font-medium text-gray-900 dark:text-white">{{ lang.name }}</div>
                    <div class="text-sm text-gray-500 dark:text-gray-400 mt-1">{{ lang.nativeName }}</div>
                  </button>
                </div>
              </div>

              <!-- Theme Selection -->
              <div class="p-6">
                <h3 class="font-medium text-gray-900 dark:text-white mb-4">Theme</h3>
                <div class="grid grid-cols-3 gap-4">
                  <button
                    @click="setTheme('light')"
                    :class="[
                      'px-4 py-3 border rounded-lg flex flex-col items-center transition-colors',
                      theme === 'light'
                        ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20'
                        : 'border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700',
                    ]"
                  >
                    <div class="w-full h-16 mb-2 bg-white rounded border border-gray-200 overflow-hidden">
                      <div class="h-full flex">
                        <div class="w-1/3 bg-gray-50 border-r border-gray-200"></div>
                        <div class="w-2/3">
                          <div class="h-4 border-b border-gray-200"></div>
                          <div class="h-3 w-3/4 mt-2 bg-gray-200 rounded"></div>
                        </div>
                      </div>
                    </div>
                    <span class="text-sm font-medium">Light</span>
                  </button>

                  <button
                    @click="setTheme('dark')"
                    :class="[
                      'px-4 py-3 border rounded-lg flex flex-col items-center transition-colors',
                      theme === 'dark'
                        ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20'
                        : 'border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700',
                    ]"
                  >
                    <div class="w-full h-16 mb-2 bg-gray-800 rounded border border-gray-700 overflow-hidden">
                      <div class="h-full flex">
                        <div class="w-1/3 bg-gray-900 border-r border-gray-700"></div>
                        <div class="w-2/3">
                          <div class="h-4 border-b border-gray-700"></div>
                          <div class="h-3 w-3/4 mt-2 bg-gray-700 rounded"></div>
                        </div>
                      </div>
                    </div>
                    <span class="text-sm font-medium">Dark</span>
                  </button>

                  <button
                    @click="setTheme('system')"
                    :class="[
                      'px-4 py-3 border rounded-lg flex flex-col items-center transition-colors',
                      theme === 'system'
                        ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20'
                        : 'border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700',
                    ]"
                  >
                    <div class="w-full h-16 mb-2 bg-gradient-to-r from-white to-gray-800 rounded border border-gray-300 dark:border-gray-600 overflow-hidden">
                      <div class="h-full flex">
                        <div class="w-1/3 bg-gray-50 dark:bg-gray-900 border-r border-gray-200 dark:border-gray-700"></div>
                        <div class="w-2/3">
                          <div class="h-4 border-b border-gray-200 dark:border-gray-700"></div>
                          <div class="h-3 w-3/4 mt-2 bg-gray-200 dark:bg-gray-700 rounded"></div>
                        </div>
                      </div>
                    </div>
                    <span class="text-sm font-medium">System</span>
                  </button>
                </div>
              </div>

              <!-- Accent Color -->
              <div class="p-6">
                <h3 class="font-medium text-gray-900 dark:text-white mb-4">Accent Color</h3>
                <div class="grid grid-cols-5 md:grid-cols-7 lg:grid-cols-10 gap-3">
                  <button
                    v-for="color in accentColors"
                    :key="color"
                    @click="selectedAccentColor = color"
                    class="w-full aspect-square rounded-full flex items-center justify-center"
                    :style="{ backgroundColor: color }"
                    :class="{ 'ring-2 ring-offset-2 ring-blue-500': selectedAccentColor === color }"
                  >
                    <CheckIcon v-if="selectedAccentColor === color" class="w-5 h-5 text-white" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Change Password Modal -->
    <div
      v-if="showPasswordModal"
      class="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50"
    >
      <div
        class="relative top-20 mx-auto p-5 border w-96 shadow-lg rounded-md bg-white dark:bg-gray-800"
      >
        <div class="mt-3">
          <h3 class="text-lg font-medium text-gray-900 dark:text-white mb-4">Change Password</h3>
          <form @submit.prevent="updatePassword" class="space-y-4">
            <div>
              <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Current Password</label>
              <input
                v-model="password.current"
                type="password"
                required
                class="w-full border border-gray-300 dark:border-gray-600 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
                placeholder="Enter current password"
              />
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">New Password</label>
              <input
                v-model="password.new"
                type="password"
                required
                class="w-full border border-gray-300 dark:border-gray-600 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
                placeholder="Enter new password"
              />
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Confirm New Password</label>
              <input
                v-model="password.confirm"
                type="password"
                required
                class="w-full border border-gray-300 dark:border-gray-600 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
                placeholder="Confirm new password"
              />
            </div>
            <div class="flex justify-end space-x-3 pt-4">
              <button
                type="button"
                @click="showPasswordModal = false"
                class="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                class="px-4 py-2 bg-blue-600 dark:bg-blue-700 text-white rounded-lg hover:bg-blue-700 dark:hover:bg-blue-800 transition-colors"
              >
                Update Password
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>

    <!-- Delete Account Modal -->
    <div
      v-if="showDeleteModal"
      class="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50"
    >
      <div
        class="relative top-20 mx-auto p-5 border w-96 shadow-lg rounded-md bg-white dark:bg-gray-800"
      >
        <div class="mt-3 text-center">
          <ExclamationTriangleIcon class="mx-auto w-12 h-12 text-red-500" />
          <h3 class="text-lg font-medium text-gray-900 dark:text-white mt-3">Delete Account</h3>
          <div class="mt-2 text-sm text-gray-500 dark:text-gray-400">
            <p>Are you sure you want to delete your account?</p>
            <p class="mt-2">All your data will be permanently removed.</p>
          </div>
          <div class="mt-6 flex justify-center space-x-4">
            <button
              @click="showDeleteModal = false"
              class="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
            >
              Cancel
            </button>
            <button
              @click="deleteAccount"
              class="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
            >
              Delete Account
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue';
import { 
  UserIcon, 
  LockClosedIcon, 
  GlobeAltIcon,
  PencilIcon,
  CheckIcon,
  ExclamationTriangleIcon,
  EnvelopeIcon,
  DevicePhoneMobileIcon,
  MapPinIcon
} from '@heroicons/vue/24/outline';

// Import brand icons from @heroicons/vue/24/solid or provide your own SVG components
import { 
  LinkIcon 
} from '@heroicons/vue/24/solid';

// Dummy icon components for social providers (replace with your own or install a suitable icon set)
const GoogleIcon = {
  template: '<svg viewBox="0 0 24 24" fill="currentColor" class="w-5 h-5"><circle cx="12" cy="12" r="10" fill="#EA4335"/><text x="12" y="16" text-anchor="middle" fill="#fff" font-size="10" font-family="Arial" dy=".3em">G</text></svg>'
};
const FacebookIcon = {
  template: '<svg viewBox="0 0 24 24" fill="currentColor" class="w-5 h-5"><circle cx="12" cy="12" r="10" fill="#1877F3"/><text x="12" y="16" text-anchor="middle" fill="#fff" font-size="10" font-family="Arial" dy=".3em">f</text></svg>'
};
const TwitterIcon = {
  template: '<svg viewBox="0 0 24 24" fill="currentColor" class="w-5 h-5"><circle cx="12" cy="12" r="10" fill="#1DA1F2"/><text x="12" y="16" text-anchor="middle" fill="#fff" font-size="10" font-family="Arial" dy=".3em">t</text></svg>'
};
const GithubIcon = {
  template: '<svg viewBox="0 0 24 24" fill="currentColor" class="w-5 h-5"><circle cx="12" cy="12" r="10" fill="#333"/><text x="12" y="16" text-anchor="middle" fill="#fff" font-size="10" font-family="Arial" dy=".3em">GH</text></svg>'
};
const MicrosoftIcon = {
  template: '<svg viewBox="0 0 24 24" fill="currentColor" class="w-5 h-5"><rect x="2" y="2" width="9" height="9" fill="#F25022"/><rect x="13" y="2" width="9" height="9" fill="#7FBA00"/><rect x="2" y="13" width="9" height="9" fill="#00A4EF"/><rect x="13" y="13" width="9" height="9" fill="#FFB900"/></svg>'
};
const AppleIcon = {
  template: '<svg viewBox="0 0 24 24" fill="currentColor" class="w-5 h-5"><circle cx="12" cy="12" r="10" fill="#000"/><text x="12" y="16" text-anchor="middle" fill="#fff" font-size="10" font-family="Arial" dy=".3em"></text></svg>'
};
import { Switch } from '@headlessui/vue';

// Tab navigation
const activeTab = ref('profile');
const tabs = [
  { id: 'profile', name: 'Profile Settings', icon: UserIcon },
  { id: 'security', name: 'Account & Security', icon: LockClosedIcon },
  { id: 'appearance', name: 'Language & Theme', icon: GlobeAltIcon },
];

// Profile settings
const user = ref({
  name: 'John Doe',
  email: 'john@example.com',
  bio: 'Web developer and educator passionate about creating interactive learning experiences.',
  phone: '+1 (555) 123-4567',
  location: 'San Francisco, USA',
  website: 'https://johndoe.dev',
  avatar: 'https://randomuser.me/api/portraits/men/1.jpg'
});

const avatarInput = ref<HTMLInputElement | null>(null);

const openFileInput = (type: string) => {
  if (type === 'avatar' && avatarInput.value) {
    avatarInput.value.click();
  }
};

const handleAvatarUpload = (event: Event) => {
  const target = event.target as HTMLInputElement;
  if (target.files && target.files[0]) {
    const reader = new FileReader();
    reader.onload = (e) => {
      if (e.target?.result) {
        user.value.avatar = e.target.result as string;
      }
    };
    reader.readAsDataURL(target.files[0]);
  }
};

const saveProfile = () => {
  console.log('Profile saved:', user.value);
  // In a real app, you would call an API here
};

const resetProfile = () => {
  // In a real app, you would reset to the original values from your database
  console.log('Profile changes discarded');
};

// Account & Security
const showPasswordModal = ref(false);
const twoFactorEnabled = ref(false);
const showDeleteModal = ref(false);

const password = ref({
  current: '',
  new: '',
  confirm: ''
});

const connectedAccounts = ref([
  { provider: 'google', name: 'Google', icon: GoogleIcon, bgColor: 'bg-red-500', connected: true },
  { provider: 'facebook', name: 'Facebook', icon: FacebookIcon, bgColor: 'bg-blue-600', connected: false },
  { provider: 'twitter', name: 'Twitter', icon: TwitterIcon, bgColor: 'bg-blue-400', connected: true },
  { provider: 'github', name: 'GitHub', icon: GithubIcon, bgColor: 'bg-gray-800', connected: false },
  { provider: 'microsoft', name: 'Microsoft', icon: MicrosoftIcon, bgColor: 'bg-gray-700', connected: false },
  { provider: 'apple', name: 'Apple', icon: AppleIcon, bgColor: 'bg-black', connected: false },
]);

const updatePassword = () => {
  if (password.value.new !== password.value.confirm) {
    alert('New passwords do not match');
    return;
  }
  console.log('Password updated');
  showPasswordModal.value = false;
  password.value = { current: '', new: '', confirm: '' };
};

const toggleAccountConnection = (provider: string) => {
  const account = connectedAccounts.value.find(a => a.provider === provider);
  if (account) {
    account.connected = !account.connected;
    console.log(`${account.name} account ${account.connected ? 'connected' : 'disconnected'}`);
  }
};

const deleteAccount = () => {
  console.log('Account deleted');
  showDeleteModal.value = false;
  // In a real app, you would redirect to login page after deletion
};

// Language & Theme
const theme = ref('system');
const selectedLanguage = ref('en');
const selectedAccentColor = ref('#3B82F6');

const languages = ref([
  { code: 'en', name: 'English', nativeName: 'English' },
  { code: 'es', name: 'Spanish', nativeName: 'Español' },
  { code: 'fr', name: 'French', nativeName: 'Français' },
  { code: 'de', name: 'German', nativeName: 'Deutsch' },
  { code: 'ja', name: 'Japanese', nativeName: '日本語' },
  { code: 'zh', name: 'Chinese', nativeName: '中文' },
]);

const accentColors = ref([
  '#3B82F6', '#6366F1', '#8B5CF6', '#EC4899', '#F43F5E',
  '#EF4444', '#F97316', '#F59E0B', '#10B981', '#14B8A6',
  '#06B6D4', '#0EA5E9', '#64748B', '#6B7280', '#71717A'
]);

const setTheme = (newTheme: string) => {
  theme.value = newTheme;
  if (newTheme === 'dark') {
    document.documentElement.classList.add('dark');
    localStorage.setItem('theme', 'dark');
  } else if (newTheme === 'light') {
    document.documentElement.classList.remove('dark');
    localStorage.setItem('theme', 'light');
  } else {
    localStorage.removeItem('theme');
    if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }
};

const formatTimeAgo = (date: Date) => {
  const seconds = Math.floor((Date.now() - date.getTime()) / 1000);
  
  let interval = Math.floor(seconds / 31536000);
  if (interval >= 1) return `${interval} year${interval === 1 ? '' : 's'} ago`;
  
  interval = Math.floor(seconds / 2592000);
  if (interval >= 1) return `${interval} month${interval === 1 ? '' : 's'} ago`;
  
  interval = Math.floor(seconds / 86400);
  if (interval >= 1) return `${interval} day${interval === 1 ? '' : 's'} ago`;
  
  return 'recently';
};

// Initialize theme from localStorage or system preference
onMounted(() => {
  const savedTheme = localStorage.getItem('theme');
  if (savedTheme === 'dark' || savedTheme === 'light') {
    setTheme(savedTheme);
  } else {
    setTheme('system');
  }
});
</script>