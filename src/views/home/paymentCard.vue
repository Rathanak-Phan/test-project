<template>
  <!-- Payment Cards -->
  <div class="grid grid-cols-1 items-center md:grid-cols-3 gap-10 p-30 ">
    <div
      v-for="(plan, index) in plans"
      :key="index"
      class="w-full max-w-sm p-4 bg-white border border-gray-200 rounded-lg shadow-sm sm:p-8 dark:bg-gray-800 dark:border-gray-700"
    >
      <!-- Plan Title -->
      <h5 class="mb-4 text-xl font-medium text-gray-500 dark:text-gray-400">
        {{ plan.title }}
      </h5>

      <!-- Price -->
      <div class="flex items-baseline text-gray-900 dark:text-white">
        <span class="text-3xl font-semibold" v-if="plan.price !== 'Free'">$</span>
        <span class="text-5xl font-extrabold tracking-tight">{{ plan.price }}</span>
        <span class="ms-1 text-xl font-normal text-gray-500 dark:text-gray-400" v-if="plan.price !== 'Free'">
          /{{ plan.period }}
        </span>
      </div>

      <!-- Features -->
      <ul role="list" class="space-y-5 my-7">
        <li
          v-for="(feature, idx) in plan.features"
          :key="idx"
          class="flex"
          :class="{ 'line-through decoration-gray-500': !feature.included }"
        >
          <svg
            class="shrink-0 w-4 h-4"
            :class="feature.included ? 'text-blue-700 dark:text-blue-500' : 'text-gray-400 dark:text-gray-200'"
            aria-hidden="true"
            xmlns="http://www.w3.org/2000/svg"
            fill="currentColor"
            viewBox="0 0 20 20"
          >
            <path
              d="M10 .5a9.5 9.5 0 1 0 9.5 9.5A9.51 9.51 0 0 0 10 .5Zm3.707 8.207-4 4a1 
              1 0 0 1-1.414 0l-2-2a1 
              1 0 0 1 1.414-1.414L9 
              10.586l3.293-3.293a1 1 
              0 0 1 1.414 1.414Z"
            />
          </svg>
          <span
            class="text-base font-normal leading-tight ms-3"
            :class="feature.included ? 'text-gray-500 dark:text-gray-200' : 'text-gray-500 dark:text-gray-400'"
          >
            {{ feature.name }}
          </span>
        </li>
      </ul>

      <!-- Button -->
      <button
        type="button"
        class="text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-200 dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-900 font-medium rounded-lg text-sm px-5 py-2.5 inline-flex justify-center w-full text-center"
      >
        {{ plan.buttonText }}
      </button>
    </div>
  </div>
</template>

<script setup>
const plans = [
  {
    title: "Standard Plan",
    price: "Free",
    period: "month",
    features: [
      { name: "Free course only", included: true },
      { name: "Watching the video", included: true },
      { name: "Download files", included: true },
      { name: "Live Class", included: false },
      { name: "Post the video", included: false },
      { name: "Get help", included: false },
    ],
    buttonText: "Get Free",
  },
  {
    title: "Medium Plan",
    price: 29,
    period: "month",
    features: [
      { name: "20 Course", included: true },
      { name: "Watching the video", included: true },
      { name: "Live class", included: true },
      { name: "Download files", included: true },
      { name: "Post the video", included: true },
      { name: "Get help", included: false },
    ],
    buttonText: "Medium",
  },
  {
    title: "Pro Plan",
    price: 59,
    period: "month",
    features: [
      { name: "20 Course", included: true },
      { name: "Watching the video", included: true },
      { name: "Live class", included: true },
      { name: "Download files", included: true },
      { name: "Post the video", included: true },
      { name: "Get help", included: true },
    ],
    buttonText: "Pro",
  },
];
</script>
