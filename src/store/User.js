import { defineStore } from 'pinia';

export const useUserStore = defineStore('user', {
  state: () => ({
    user: {
      id: 1,
      firstName: 'John',
      lastName: 'Doe',
      email: 'john.doe@example.com',
      joinedDate: '2025-01-01',
      profilePicture: '/placeholder-profile.jpg',
    },
    preferences: {
      theme: 'light',
      notifications: {
        email: true,
        push: false,
      },
      language: 'en',
    },
  }),
  actions: {
    // Update user profile
    updateProfile(updatedUser) {
      this.user = { ...this.user, ...updatedUser };
    },

    // Update user preferences
    updatePreferences(updatedPreferences) {
      this.preferences = { ...this.preferences, ...updatedPreferences };
    },

    // Set theme
    setTheme(theme) {
      this.preferences.theme = theme;
      document.documentElement.classList.toggle('dark', theme === 'dark');
    },

    // Simulate password change (mock action, no actual password storage)
    changePassword(currentPassword, newPassword) {
      // In a real app, this would validate currentPassword and newPassword via an API
      return new Promise((resolve, reject) => {
        setTimeout(() => {
          if (newPassword.length >= 8) {
            resolve('Password changed successfully');
          } else {
            reject('Password must be at least 8 characters long');
          }
        }, 1000);
      });
    },
  },
});