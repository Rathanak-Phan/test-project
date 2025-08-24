<template>
    <div class="min-h-screen bg-gradient-to-br from-blue-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 p-8">
      <!-- Header -->
      <header class="mb-10">
        <h1 class="text-3xl font-bold text-gray-900 dark:text-white">Messages</h1>
        <p class="mt-2 text-lg text-gray-600 dark:text-gray-300">Communicate with your instructors and manage course-related questions.</p>
      </header>
  
      <!-- Layout: Sidebar for Conversations, Main Area for Messages -->
      <div class="flex flex-col lg:flex-row gap-6">
        <!-- Conversations Sidebar -->
        <div class="lg:w-1/3 bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
          <div class="flex justify-between items-center mb-4">
            <h2 class="text-xl font-semibold text-gray-900 dark:text-white">Conversations</h2>
            <button 
              class="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
              @click="startNewConversation"
            >
              New Message
            </button>
          </div>
          <input 
            v-model="searchConversations" 
            type="text" 
            placeholder="Search conversations..." 
            class="w-full px-4 py-2 mb-4 rounded-lg bg-gray-100 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <div class="space-y-2">
            <div 
              v-for="conversation in filteredConversations" 
              :key="conversation.id" 
              class="p-3 rounded-lg cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-700 transition"
              :class="{ 'bg-blue-100 dark:bg-blue-900': selectedConversation?.id === conversation.id }"
              @click="selectConversation(conversation)"
            >
              <h3 class="text-sm font-medium text-gray-900 dark:text-white">{{ conversation.courseTitle }}</h3>
              <p class="text-xs text-gray-500 dark:text-gray-400">{{ conversation.instructor }}</p>
              <p class="text-xs text-gray-600 dark:text-gray-300 truncate">{{ conversation.lastMessage }}</p>
            </div>
            <p v-if="!filteredConversations.length" class="text-center text-gray-500 dark:text-gray-400">No conversations found.</p>
          </div>
        </div>
  
        <!-- Messages Area -->
        <div class="lg:w-2/3 bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
          <div v-if="selectedConversation">
            <div class="flex justify-between items-center mb-4">
              <div>
                <h2 class="text-xl font-semibold text-gray-900 dark:text-white">{{ selectedConversation.courseTitle }}</h2>
                <p class="text-sm text-gray-500 dark:text-gray-400">Instructor: {{ selectedConversation.instructor }}</p>
              </div>
              <button 
                class="bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-white px-4 py-2 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 transition"
                @click="selectedConversation = null"
              >
                Back
              </button>
            </div>
            <div class="h-96 overflow-y-auto border border-gray-200 dark:border-gray-700 rounded-lg p-4 mb-4">
              <div v-for="message in selectedConversation.messages" :key="message.id" class="mb-4">
                <div 
                  class="p-3 rounded-lg max-w-md"
                  :class="{
                    'bg-blue-600 text-white ml-auto': message.sender === 'student',
                    'bg-gray-200 dark:bg-gray-700 text-gray-900 dark:text-white': message.sender === 'instructor'
                  }"
                >
                  <p class="text-sm">{{ message.content }}</p>
                  <p class="text-xs text-gray-300 dark:text-gray-400 mt-1">{{ formatDate(message.timestamp) }}</p>
                </div>
              </div>
            </div>
            <div class="flex gap-2">
              <input 
                v-model="newMessage" 
                type="text" 
                placeholder="Type your message..." 
                class="flex-1 px-4 py-2 rounded-lg bg-gray-100 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                @keyup.enter="sendMessage"
              />
              <button 
                class="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
                @click="sendMessage"
              >
                Send
              </button>
            </div>
          </div>
          <div v-else class="text-center text-gray-500 dark:text-gray-400 h-full flex items-center justify-center">
            Select a conversation or start a new one to begin messaging.
          </div>
        </div>
      </div>
  
      <!-- New Conversation Modal -->
      <div 
        v-if="showNewConversation" 
        class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
        @click.self="showNewConversation = false"
      >
        <div class="bg-white dark:bg-gray-800 rounded-lg p-6 w-full max-w-md">
          <h3 class="text-lg font-semibold text-gray-900 dark:text-white">New Conversation</h3>
          <select 
            v-model="newConversationCourse" 
            class="w-full px-4 py-2 mt-4 rounded-lg bg-gray-100 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 text-gray-900 dark:text-white focus:outline-none"
          >
            <option value="" disabled>Select a course</option>
            <option v-for="course in courseStore.enrolledCourses" :key="course.id" :value="course.id">
              {{ course.title }}
            </option>
          </select>
          <textarea 
            v-model="newConversationMessage" 
            placeholder="Type your message..." 
            class="w-full px-4 py-2 mt-4 rounded-lg bg-gray-100 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            rows="4"
          ></textarea>
          <div class="mt-4 flex space-x-2">
            <button 
              class="flex-1 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
              @click="createConversation"
            >
              Send
            </button>
            <button 
              class="flex-1 bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-white px-4 py-2 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 transition"
              @click="showNewConversation = false"
            >
              Cancel
            </button>
          </div>
        </div>
      </div>
    </div>
  </template>
  
  <script setup>
  import { ref, computed } from 'vue';
  import { useCourseStore } from '../../../../store/CourseEnrolled.js';
  
  const courseStore = useCourseStore();
  
  const searchConversations = ref('');
  const selectedConversation = ref(null);
  const newMessage = ref('');
  const showNewConversation = ref(false);
  const newConversationCourse = ref('');
  const newConversationMessage = ref('');
  
  // Mock conversations data (since the store doesn't include messages)
  const conversations = ref([
    {
      id: 1,
      courseId: 1,
      courseTitle: 'Web Development',
      instructor: 'Dr. Jane Smith',
      lastMessage: 'Can you clarify the CSS flexbox assignment?',
      messages: [
        { id: 1, sender: 'student', content: 'Can you clarify the CSS flexbox assignment?', timestamp: '2025-05-07T10:00:00' },
        { id: 2, sender: 'instructor', content: 'Sure, the assignment focuses on using flexbox for layout. Check the material on CSS Tricks for examples.', timestamp: '2025-05-07T11:30:00' }
      ]
    },
    {
      id: 2,
      courseId: 3,
      courseTitle: 'Data Science',
      instructor: 'Prof. John Doe',
      lastMessage: 'Is there an extension for the quiz?',
      messages: [
        { id: 1, sender: 'student', content: 'Is there an extension for the quiz?', timestamp: '2025-05-06T09:00:00' },
        { id: 2, sender: 'instructor', content: 'No extensions, but you can review the material beforehand.', timestamp: '2025-05-06T10:15:00' }
      ]
    }
  ]);
  
  // Filtered conversations based on search
  const filteredConversations = computed(() => {
    if (!searchConversations.value.trim()) return conversations.value;
    const query = searchConversations.value.toLowerCase();
    return conversations.value.filter(
      conv => 
        conv.courseTitle.toLowerCase().includes(query) ||
        conv.instructor.toLowerCase().includes(query) ||
        conv.lastMessage.toLowerCase().includes(query)
    );
  });
  
  // Select a conversation
  const selectConversation = (conversation) => {
    selectedConversation.value = conversation;
  };
  
  // Send a message in the selected conversation
  const sendMessage = () => {
    if (!newMessage.value.trim() || !selectedConversation.value) return;
    selectedConversation.value.messages.push({
      id: selectedConversation.value.messages.length + 1,
      sender: 'student',
      content: newMessage.value,
      timestamp: new Date().toISOString()
    });
    selectedConversation.value.lastMessage = newMessage.value;
    newMessage.value = '';
  };
  
  // Start a new conversation
  const startNewConversation = () => {
    showNewConversation.value = true;
  };
  
  // Create a new conversation
  const createConversation = () => {
    if (!newConversationCourse.value || !newConversationMessage.value.trim()) return;
    const course = courseStore.getCourseById(newConversationCourse.value);
    const newConv = {
      id: conversations.value.length + 1,
      courseId: course.id,
      courseTitle: course.title,
      instructor: `Instructor for ${course.title}`, // Mock instructor
      lastMessage: newConversationMessage.value,
      messages: [
        { id: 1, sender: 'student', content: newConversationMessage.value, timestamp: new Date().toISOString() }
      ]
    };
    conversations.value.push(newConv);
    showNewConversation.value = false;
    newConversationCourse.value = '';
    newConversationMessage.value = '';
    selectConversation(newConv);
  };
  
  // Format date for display
  const formatDate = (timestamp) => {
    return new Date(timestamp).toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };
  </script>
  
  <style scoped>
  /* Additional Tailwind or custom styles if needed */
  </style>