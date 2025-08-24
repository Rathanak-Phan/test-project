<template>
  <li class="relative group flex items-center" ref="dropdownRef">
    <!-- Main Button -->
    <a
      href="#"
      class="hover:text-blue-600 transition-colors duration-200 flex items-center"
      @mouseenter="!isMobile && (isExploreOpen = true)"
      @mouseleave="!isMobile && (isExploreOpen = false)"
      @click.prevent="toggleExplore"
    >
      {{ title }}
      <i class="fa-solid fa-chevron-down ml-3"></i>
    </a>
    
    <!-- Dropdown Content -->
    <div
      class="absolute left-[-5.45rem] md:left-0 top-full mt-4 md:mt-6 md:mr-6 md:w-64 w-screen bg-gray-300 text-gray-800 rounded-md shadow-lg py-1 z-50 transition-all duration-200"
      :class="{
        'opacity-0 invisible group-hover:opacity-100 group-hover:visible': !isMobile,
        'block': isMobile && isExploreOpen,
        'hidden': isMobile && !isExploreOpen
      }"
    >
      <div
        v-for="(category, index) in items"
        :key="index"
        class="relative"
        @mouseenter="!isMobile && (hoveredCategoryIndex = index)"
        @mouseleave="!isMobile && (hoveredCategoryIndex = null)"
      >
        <!-- Category Button -->
        <a
          href="#"
          class="flex justify-between px-4 py-2 hover:bg-blue-50 hover:text-blue-600 duration-200"
          @click.prevent="toggleCategory(index)"
        >
          {{ category.name }}
          <i
            :class="[
              'ml-3 fa-solid',
              (hoveredCategoryIndex === index || clickedCategoryIndex === index)
                ? 'fa-arrow-down'
                : 'fa-arrow-right'
            ]"
          ></i>
        </a>
        
        <!-- Subcategories -->
        <div
          v-if="hoveredCategoryIndex === index || clickedCategoryIndex === index"
          :class="{
            'md:absolute md:left-full md:top-0 md:w-64': true,
            'block md:hidden': isMobile,
            'hidden md:block': !isMobile
          }"
          class="bg-gray-200 text-gray-800 rounded-md shadow-lg py-1 z-50 transition-all duration-200"
        >
          <a
            v-for="(sub, subIndex) in category.subcategories"
            :key="subIndex"
            href="#"
            class="block px-4 py-2 hover:bg-blue-50 hover:text-blue-600"
          >
            {{ sub }}
          </a>
        </div>
      </div>
    </div>
  </li>
</template>

<script>
export default {
  props: {
    title: {
      type: String,
      default: "Explore"
    },
    items: {
      type: Array,
      required: true
    }
  },
  data() {
    return {
      isMobile: false,
      isExploreOpen: false,
      hoveredCategoryIndex: null,
      clickedCategoryIndex: null
    };
  },
  mounted() {
    this.checkIfMobile();
    window.addEventListener("resize", this.checkIfMobile);
    
    // Add click outside event listener to close dropdown
    document.addEventListener('click', this.handleClickOutside);
  },
  beforeUnmount() {
    window.removeEventListener("resize", this.checkIfMobile);
    
    // Remove click outside event listener
    document.removeEventListener('click', this.handleClickOutside);
  },
  methods: {
    checkIfMobile() {
      this.isMobile = window.innerWidth < 768;
    },
    toggleExplore() {
      if (this.isMobile) {
        this.isExploreOpen = !this.isExploreOpen;
        this.clickedCategoryIndex = null;
      }
    },
    toggleCategory(index) {
      this.clickedCategoryIndex =
        this.clickedCategoryIndex === index ? null : index;
    },
    // New method to handle clicks outside the dropdown
    handleClickOutside(event) {
      if (this.$refs.dropdownRef && !this.$refs.dropdownRef.contains(event.target)) {
        // Close the dropdown and all subcategories
        this.isExploreOpen = false;
        this.clickedCategoryIndex = null;
      }
    }
  }
};
</script>