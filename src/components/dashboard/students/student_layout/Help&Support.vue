<template>
  <div class="p-6 bg-gray-100 dark:bg-gray-900 text-gray-800 dark:text-white">
    <div class="mb-8">
      <h1 class="text-2xl font-semibold">Help & Support</h1>
      <p class="mt-2 text-lg">Find answers to common questions, contact our support team, or submit a support ticket.</p>
    </div>

    <!-- FAQs Section -->
    <div class="mb-8">
      <h2 class="text-xl font-semibold mb-4">Frequently Asked Questions</h2>
      <div class="space-y-4">
        <div v-for="(faq, index) in faqs" :key="index" class="bg-white dark:bg-gray-800 p-4 rounded-lg shadow">
          <button 
            class="w-full text-left flex justify-between items-center" 
            @click="toggleFaq(index)"
          >
            <h3 class="text-lg font-medium">{{ faq.question }}</h3>
            <span class="text-blue-600 dark:text-blue-400">{{ faq.isOpen ? '−' : '+' }}</span>
          </button>
          <p v-if="faq.isOpen" class="mt-2 text-sm text-gray-500 dark:text-gray-400">{{ faq.answer }}</p>
        </div>
      </div>
    </div>

    <!-- Contact Information -->
    <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
      <div class="bg-white dark:bg-gray-800 p-4 rounded-lg shadow">
        <h2 class="text-lg font-medium">Contact Support</h2>
        <p class="mt-2 text-sm text-gray-500 dark:text-gray-400">Reach out to our team for assistance.</p>
        <div class="mt-4 space-y-2">
          <p><strong>Email:</strong> support@example.com</p>
          <p><strong>Phone:</strong> +1 (800) 123-4567</p>
          <p><strong>Hours:</strong> Mon-Fri, 9 AM - 5 PM</p>
        </div>
      </div>
      <div class="bg-white dark:bg-gray-800 p-4 rounded-lg shadow">
        <h2 class="text-lg font-medium">Live Chat</h2>
        <p class="mt-2 text-sm text-gray-500 dark:text-gray-400">Chat with a support agent in real-time.</p>
        <button 
          class="mt-4 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
          @click="startLiveChat"
        >
          Start Live Chat
        </button>
      </div>
    </div>

    <!-- Support Ticket Form -->
    <div>
      <h2 class="text-xl font-semibold mb-4">Submit a Support Ticket</h2>
      <div class="bg-white dark:bg-gray-800 p-6 rounded-lg shadow">
        <div class="grid grid-cols-1 gap-4">
          <div>
            <label for="subject" class="block text-sm font-medium">Subject</label>
            <input 
              id="subject" 
              v-model="ticket.subject" 
              type="text" 
              class="mt-1 w-full p-2 border rounded-lg dark:bg-gray-700 dark:border-gray-600 dark:text-white"
              placeholder="Briefly describe your issue"
            >
          </div>
          <div>
            <label for="description" class="block text-sm font-medium">Description</label>
            <textarea 
              id="description" 
              v-model="ticket.description" 
              rows="4" 
              class="mt-1 w-full p-2 border rounded-lg dark:bg-gray-700 dark:border-gray-600 dark:text-white"
              placeholder="Provide details about your issue"
            ></textarea>
          </div>
          <div>
            <label for="priority" class="block text-sm font-medium">Priority</label>
            <select 
              id="priority" 
              v-model="ticket.priority" 
              class="mt-1 w-full p-2 border rounded-lg dark:bg-gray-700 dark:border-gray-600 dark:text-white"
            >
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>
          </div>
          <button 
            class="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
            :disabled="!isFormValid"
            @click="submitTicket"
          >
            Submit Ticket
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue';
import { useRouter } from 'vue-router';

// FAQ data
const faqs = ref([
  {
    question: 'How do I reset my password?',
    answer: 'You can reset your password by clicking "Forgot Password" on the login page and following the instructions sent to your email.',
    isOpen: false
  },
  {
    question: 'How can I contact support?',
    answer: 'You can reach our support team via email at support@example.com, phone at +1 (800) 123-4567, or through live chat during business hours.',
    isOpen: false
  },
  {
    question: 'What are the support hours?',
    answer: 'Our support team is available Monday through Friday, from 9 AM to 5 PM.',
    isOpen: false
  }
]);

// Support ticket form data
const ticket = ref({
  subject: '',
  description: '',
  priority: 'medium'
});

const router = useRouter();

// Toggle FAQ visibility
const toggleFaq = (index) => {
  faqs.value[index].isOpen = !faqs.value[index].isOpen;
};

// Form validation
const isFormValid = computed(() => 
  ticket.value.subject.trim() !== '' && ticket.value.description.trim() !== ''
);

// Methods
const startLiveChat = () => {
  // Placeholder for live chat integration
  alert('Live chat feature is not implemented yet.');
};

const submitTicket = () => {
  if (isFormValid.value) {
    // Placeholder for ticket submission logic
    alert(`Ticket submitted!\nSubject: ${ticket.value.subject}\nPriority: ${ticket.value.priority}`);
    ticket.value.subject = '';
    ticket.value.description = '';
    ticket.value.priority = 'medium';
  }
};
</script>

<style scoped>
/* Additional Tailwind or custom styles if needed */
</style>