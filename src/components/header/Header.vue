<template>
  <header
    class="sticky top-0 z-50 dark:bg-[#112D4E] bg-gray-200 shadow-md dark:text-white text-gray-900"
  >
    <div
      class="flex justify-between items-center px-5 md:px-10 lg:px-12 dark:bg-[#112D4E] bg-gray-200 h-[54px] md:h-[72px] dark:text-white text-gray-900"
    >
      <div class="flex items-center justify-start gap-3 md:gap-5">
        <!-- logo -->
        <div class="flex items-center justify-center">
          <router-link
            to="/"
            class="font-bold md:text-2xl text-xl dark:text-white text-gray-900 flex items-center hover:text-red-600 transition-colors duration-200"
          >
            E-edu
          </router-link>
        </div>
        <!-- navbar -->
        <nav>
          <ul
            class="flex justify-between items-center md:gap-5 gap-1 text-md font-medium"
          >
            <Explore :title="'Explore'" :items="categories" />

            <div class="hidden md:flex gap-5">
              <li>
                <router-link
                  to="/dashboard/course-enrolled"
                  class="hover:text-blue-600 transition-colors duration-200"
                  >My Course</router-link
                >
              </li>
              <li>
                <router-link
                  to="/docs"
                  class="hover:text-blue-600 transition-colors duration-200"
                  >Docs</router-link
                >
              </li>
              <li>
                <router-link
                  to="/certificates"
                  class="hover:text-blue-600 transition-colors duration-200"
                  >Certificate</router-link
                >
              </li>
            </div>
          </ul>
        </nav>
      </div>
      <!-- user acc -->
      <div class="flex items-center justify-end gap-5">
        <!-- theme mode -->
        <ThemeMode />
        <!-- for desktop -->
        <div class="hidden md:flex items-center justify-center gap-5">
          <router-link
            to="/instructor"
            class="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition duration-200 text-sm font-semibold shadow"
          >
            For Teacher
          </router-link>
          <router-link
            to="/notifications"
          >
            <i
              class="fa-regular fa-bell text-xl dark:text-white text-gray-900 hover:text-blue-500 transition-colors duration-200 cursor-pointer"
            ></i>
          </router-link>
          <div>
            <Menu />
          </div>
        </div>
        <!-- for mobile -->
        <div class="md:hidden flex items-center justify-center gap-5">
          <!-- <button class="px-4 py-2 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition duration-200 text-sm font-semibold shadow">
                    Login
                </button> -->
          <Menu />
        </div>
      </div>
    </div>
  </header>
</template>

<script>
import Explore from "../header/Explore.vue";
import Menu from "../header/Menu.vue";
import ThemeMode from "../../context/ThemeMode.vue";

export default {
  components: { Explore, Menu, ThemeMode },
  data() {
    return {
      categories: [
        {
          name: "Web Development",
          subcategories: [
            "HTML",
            "CSS",
            "JavaScript",
            "React",
            "Node.js",
            "Vue.js",
            "Angular",
            "Django",
            "Flask",
            "Ruby on Rails",
            "PHP",
            "ASP.NET",
          ],
        },
        {
          name: "Data Science",
          subcategories: [
            "Python",
            "R",
            "Machine Learning",
            "Deep Learning",
            "Data Analysis",
            "Data Visualization",
            "Statistics",
            "Big Data",
            "SQL",
            "NoSQL",
          ],
        },
        {
          name: "Mobile Development",
          subcategories: [
            "Android",
            "iOS",
            "Flutter",
            "React Native",
            "Swift",
            "Kotlin",
            "Java",
            "Xamarin",
            "Ionic",
            "Cordova",
            "PhoneGap",
            "Unity",
          ],
        },
        {
          name: "Business & Management",
          subcategories: [
            "Marketing",
            "Finance",
            "Entrepreneurship",
            "Project Management",
            "Business Analysis",
            "Operations Management",
            "Supply Chain Management",
            "Human Resources",
          ],
        },
        {
          name: "Design",
          subcategories: [
            "UI/UX",
            "Graphic Design",
            "Web Design",
            "Product Design",
            "Motion Graphics",
            "3D Design",
            "Interior Design",
            "Fashion Design",
            "Game Design",
          ],
        },
        {
          name: "Marketing",
          subcategories: [
            "SEO",
            "Content Marketing",
            "Social Media",
            "Email Marketing",
            "Affiliate Marketing",
            "PPC Advertising",
            "Influencer Marketing",
            "Branding",
            "Market Research",
          ],
        },
        {
          name: "IT & Software",
          subcategories: [
            "Cloud Computing",
            "Cybersecurity",
            "DevOps",
            "Networking",
            "Database Management",
            "System Administration",
            "IT Support",
            "Software Testing",
            "Quality Assurance",
          ],
        },
        {
          name: "Personal Development",
          subcategories: [
            "Productivity",
            "Mindfulness",
            "Leadership",
            "Public Speaking",
            "Time Management",
            "Goal Setting",
            "Emotional Intelligence",
            "Career Development",
            "Negotiation Skills",
          ],
        },
        {
          name: "Health & Fitness",
          subcategories: [
            "Nutrition",
            "Yoga",
            "Mental Health",
            "Fitness Training",
            "Weight Loss",
            "Healthy Cooking",
            "Meditation",
            "Pilates",
            "Zumba",
          ],
        },
        {
          name: "Photography",
          subcategories: [
            "Portrait",
            "Landscape",
            "Editing",
            "Lighting",
            "Composition",
            "Photojournalism",
            "Fashion Photography",
            "Wildlife Photography",
            "Street Photography",
          ],
        },
        {
          name: "Music",
          subcategories: [
            "Guitar",
            "Piano",
            "Music Production",
            "Music Theory",
            "Singing",
            "Songwriting",
            "Music Composition",
            "DJing",
            "Music Business",
          ],
        },
        {
          name: "Languages",
          subcategories: [
            "Spanish",
            "French",
            "Mandarin",
            "German",
            "Italian",
            "Japanese",
            "Korean",
            "Russian",
            "Arabic",
            "English",
            "Portuguese",
          ],
        },
        {
          name: "Arts & Crafts",
          subcategories: [
            "Painting",
            "Drawing",
            "DIY",
            "Sculpting",
            "Photography",
            "Calligraphy",
            "Knitting",
            "Crochet",
            "Woodworking",
            "Pottery",
          ],
        },
        {
          name: "Cooking",
          subcategories: [
            "Baking",
            "Healthy Cooking",
            "International Cuisine",
            "Vegetarian",
            "Vegan",
            "Grilling",
            "Barbecue",
            "Meal Prep",
            "Slow Cooking",
          ],
        },
      ],
    };
  },
};
</script>
