
<template>
    <div class=" max-w-6xl mx-auto p-6 space-y-6">
        <!-- Title -->
        <h2 class="text-2xl font-bold text-gray-800 dark:text-white mb-4">
            Student Feed
        </h2>
            
    <!-- Feed items -->
    <div
      v-for="(item, index) in feed"
      :key="index"
      class="bg-white dark:bg-gray-800 shadow rounded-2xl p-5 border border-gray-200 dark:border-gray-700 hover:shadow-md transition"
      >
      <!-- Header -->
      <div class="flex items-center justify-between mb-3">
          <div class="flex items-center">
              <img
              class="w-10 h-10 rounded-full"
              :src="item.author.avatar"
              :alt="item.author.name"
              />
              <div class="ml-3">
                  <p class="text-sm font-semibold text-gray-900 dark:text-white">
                      {{ item.author.name }}
                    </p>
                    <p class="text-xs text-gray-500">{{ item.time }}</p>
          </div>
        </div>
        <span
        class="px-2 py-1 text-xs rounded-lg font-medium"
        :class="{
            'bg-blue-100 text-blue-700': item.type === 'announcement',
            'bg-green-100 text-green-700': item.type === 'assignment',
            'bg-yellow-100 text-yellow-700': item.type === 'discussion',
        }"
        >
        {{ item.type }}
    </span>
</div>

<!-- Content -->
<div class="text-gray-700 dark:text-gray-300">
    <p v-if="item.text">{{ item.text }}</p>
    <div v-if="item.link" class="mt-2">
        <a
        :href="item.link"
        target="_blank"
        class="text-blue-600 hover:underline text-sm"
        >
            View more →
        </a>
        </div>
      </div>

      <!-- Actions -->
      <div class="flex gap-8 mt-4 text-sm text-gray-500">
        <button class="hover:text-blue-600">👍 Like</button>
        <button class="hover:text-blue-600">💬 Comment</button>
        <button class="hover:text-blue-600">↗ Share</button>
    </div>
</div>
</div>
</template>

<script setup>
const feed = [
    {
        type: "announcement",
        author: {
            name: "Dr. Emily Carter",
      avatar:
        "https://flowbite.s3.amazonaws.com/blocks/marketing-ui/avatars/karen-nelson.png",
    },
    time: "2h ago",
    text: "📢 New module on *Data Visualization* has been added to the Statistics course.",
    link: "#",
  },
  {
    type: "assignment",
    author: {
      name: "Course Admin",
      avatar:
        "https://flowbite.s3.amazonaws.com/blocks/marketing-ui/avatars/roberta-casas.png",
    },
    time: "1d ago",
    text: "📝 Assignment 3 (Machine Learning Basics) is now live. Submit by August 28.",
    link: "#",
  },
  {
    type: "discussion",
    author: {
      name: "John Doe",
      avatar:
        "https://flowbite.s3.amazonaws.com/blocks/marketing-ui/avatars/jese-leos.png",
    },
    time: "3d ago",
    text: "What resources do you recommend for learning about React state management?",
    link: "#",
  },
];
</script>
