<template>
  <div
    class="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-300"
  >
    <div class="container mx-auto px-4 py-12">
      <HeroSection />
      <SearchBar />
      <TaglineSection />
    </div>

    <div class="container mx-auto px-4 py-8">
      <!-- Learning Cards Row -->
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
        <LearningCard
          title="Prepare for certifications with trusted content"
          :hasDescription="false"
          iconColor="bg-blue-600"
        />
        <LearningCard
          title="Solve the problem at hand"
          description="Get just-in-time product training. It's fast and free."
          iconColor="bg-red-500"
        />
        <LearningCard
          title="Learn new skills"
          description="Thrive in your field or take your team to the next level."
          iconColor="bg-yellow-400"
        />
        <LearningCard
          title="Explore new opportunities"
          description="Upskill and unlock new career paths."
          iconColor="bg-cyan-400"
        />
      </div>

      <!-- Resources Section -->
      <h2 class="text-2xl font-bold mb-6 text-gray-800 dark:text-gray-200">
        Get started with free resources.
      </h2>
      <Card />
    </div>

    <!-- Popular Courses Section -->
    <div class="container mx-auto px-4 py-8">
      <h2 class="text-2xl font-bold mt-16 mb-7 text-gray-800 dark:text-gray-200">
        Popular Courses
      </h2>
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
        <ResourceCard
          title="Web Development Bootcamp"
          linkText="Start Learning"
          imageSrc="https://th.bing.com/th/id/OIP.o6poKhnzHD3zis7FoA0PDQHaEK?w=308&h=180&c=7&r=0&o=7&pid=1.7&rm=3"
        />
        <ResourceCard
          title="Mastering Data Science"
          linkText="Explore Course"
          imageSrc="https://tse2.mm.bing.net/th/id/OIP.O73U-AFSvpQw7SsEfJ5HiAHaEO?r=0&rs=1&pid=ImgDetMain&o=7&rm=3"
        />
        <ResourceCard
          title="Cloud Computing Fundamentals"
          linkText="Enroll Now"
          imageSrc="https://tse4.mm.bing.net/th/id/OIP.UHtP6H1C13ojyUwSZbTEWAHaEt?r=0&rs=1&pid=ImgDetMain&o=7&rm=3"
        />
        <ResourceCard
          title="UI/UX Design Essentials"
          linkText="Learn Design"
          imageSrc="https://tse4.mm.bing.net/th/id/OIP.vv3T1_3tvUd3WOvk1oy1awAAAA?r=0&w=474&h=266&rs=1&pid=ImgDetMain&o=7&rm=3"
        />
        <ResourceCard
          title="Cybersecurity Basics"
          linkText="Secure Your Skills"
          imageSrc="https://tse1.mm.bing.net/th/id/OIP.9ukuR9-7v_kFbaPXrw-hsAHaEH?r=0&rs=1&pid=ImgDetMain&o=7&rm=3"
        />
        <ResourceCard
          title="Mobile App Development with Flutter"
          linkText="Join Course"
          imageSrc="https://th.bing.com/th/id/OIP.9M8DZT4n0G3wqCC-SeipBQHaEK?r=0&o=7rm=3&rs=1&pid=ImgDetMain&o=7&rm=3"
        />
      </div>
    </div>

    <div
      class="min-h-screen bg-gray-100 dark:bg-gray-900 flex items-center justify-center p-4 font-inter antialiased"
    >
      <div class="w-full max-w-4xl flex flex-col items-center">
        <!-- Header Section -->
        <div
          class="flex flex-col md:flex-row items-center justify-center w-full mb-12 relative"
        >
          <!-- Main Logo Blob -->
          <div class="relative z-10 p-4">
            <svg
              width="200"
              height="200"
              viewBox="0 0 200 200"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M100 1.81057C133.565 -1.10931 170.817 10.3683 189.761 34.0205C208.705 57.6727 202.664 91.8797 190.729 126.836C178.794 161.791 166.402 196.225 125.702 198.884C85.0017 201.543 45.4418 178.536 21.8491 157.067C-1.74347 135.598 -11.4589 115.542 6.84594 88.0463C25.1508 60.5505 60.7061 24.3828 100 1.81057Z"
                fill="#1E88E5"
              />
            </svg>
          </div>
          <!-- Small Top-Right Blob -->
          <div class="absolute top-0 right-0 mt-8 mr-12 opacity-80">
            <svg
              width="40"
              height="40"
              viewBox="0 0 40 40"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M20 1.05837C27.2415 -0.635836 34.6295 4.38139 37.8398 9.1764C41.05 13.9714 39.5855 20.4632 38.4069 25.5459C37.2283 30.6285 36.3197 36.2134 31.0664 37.0792C25.813 37.945 20.6698 34.0049 14.8966 31.1396C9.12339 28.2743 3.32629 27.2536 1.48795 22.348C-0.350392 17.4424 5.37854 11.979 11.0877 8.52041C16.7969 5.06186 16.0354 1.75258 20 1.05837Z"
                fill="#F97316"
              />
            </svg>
          </div>

          <!-- Text and Link -->
          <div class="md:ml-12 text-center md:text-left">
            <p class="text-gray-700 max-w-sm dark:text-gray-200">
              Easily manage your teams with the admin portal.
            </p>
            <a
              href="#"
              class="text-blue-600 font-medium mt-2 inline-flex items-center group transition-colors duration-200 hover:text-blue-700"
            >
              Request a demo
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                class="ml-1 transition-transform group-hover:translate-x-1"
              >
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </a>
          </div>
        </div>

        <!-- Testimonial Section -->
        <div
          class="bg-white dark:bg-blue-950 rounded-xl shadow-lg p-8 md:p-12 w-full max-w-8xl relative overflow-hidden"
        >
          <!-- Blob in the bottom left -->
          <div class="absolute bottom-0 left-0 -mb-16 ml-8">
            <svg
              width="150"
              height="150"
              viewBox="0 0 150 150"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M75.3121 2.37877C105.158 -2.48316 132.196 13.9042 144.928 35.8459C157.66 57.7877 156.401 89.2847 141.056 109.919C125.711 130.554 96.1105 141.282 66.2652 144.757C36.4199 148.232 5.58428 141.603 0.695843 115.118C-4.19259 88.6322 19.3402 62.4332 38.6948 41.5165C58.0494 20.6001 45.4654 7.24075 75.3121 2.37877Z"
                fill="#3B82F6"
              />
            </svg>
          </div>
          <div class="relative z-10 text-center">
            <p
              class="text-2xl md:text-4xl font-light leading-tight dark:text-gray-200 text-gray-800 mb-6 px-4 md:px-12 lg:px-24"
            >
              “Certifications changed my life and formed my career trajectory.
              The provide me knowledge that i will get a good job.”
            </p>
            <p
              class="text-lg md:text-xl font-semibold text-gray-800 dark:text-gray-200"
            >
              Rathanak-Phan, RoeunSaoly, Norak-PNG, ....
            </p>
            <p class="text-sm md:text-base text-gray-500 dark:text-green-500">
              Frontend Developer jor 🍒
            </p>
          </div>
        </div>
      </div>
    </div>

    <FeedBack />
    <StatsSection />
    <PricingSection />
    <NewsletterSection />
  </div>
</template>

<script setup>
import HeroSection from "./home/HeroSection.vue";
import Card from "../components/card/Card.vue";
import FeedBack from "./home/FeedBack.vue";
import SearchBar from "./home/SearchBar.vue";
import TaglineSection from "./home/TaglineSection.vue";
import LearningCard from "./home/LearningCard.vue";
import ResourceCard from "./home/ResourceCard.vue";
import StatsSection from "./home/StatsSection.vue";
import NewsletterSection from "./home/NewsletterSection.vue";
import PricingSection from "./home/PricingSection.vue";
</script>
