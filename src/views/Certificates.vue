<template>
  <div
    class="min-h-screen bg-gray-50 dark:bg-gray-900 py-12 px-4 transition-colors duration-300"
  >
    <div class="max-w-4xl mx-auto">
      <!-- Header -->
      <div class="flex justify-between items-center mb-8">
        <button
          @click="$router.back()"
          class="flex items-center text-indigo-600 dark:text-indigo-400 hover:text-indigo-800 dark:hover:text-indigo-300 transition-colors"
        >
          <svg
            class="w-5 h-5 mr-1"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M10 19l-7-7m0 0l7-7m-7 7h18"
            />
          </svg>
          Back to Course
        </button>
        <div class="flex items-center">
          <button
            @click="downloadCertificate"
            class="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg flex items-center transition-colors"
          >
            <svg
              class="w-5 h-5 mr-2"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
              />
            </svg>
            Download Certificate
          </button>
        </div>
      </div>

      <!-- Certificate -->
      <div
        class="bg-white dark:bg-gray-800 rounded-xl shadow-2xl overflow-hidden transition-colors duration-300"
      >
        <!-- Certificate Border -->
        <div class="border-8 border-indigo-100 dark:border-indigo-900 p-2">
          <div
            class="border-4 border-indigo-200 dark:border-indigo-800 p-8 relative"
          >
            <!-- Decorative Elements -->
            <div class="absolute top-0 left-0 w-24 h-24 opacity-20">
              <svg
                viewBox="0 0 100 100"
                class="text-indigo-500 dark:text-indigo-400"
              >
                <path
                  d="M50,5 L65,40 L100,40 L70,60 L85,95 L50,75 L15,95 L30,60 L0,40 L35,40 Z"
                  fill="currentColor"
                />
              </svg>
            </div>
            <div
              class="absolute bottom-0 right-0 w-24 h-24 opacity-20 rotate-180"
            >
              <svg
                viewBox="0 0 100 100"
                class="text-indigo-500 dark:text-indigo-400"
              >
                <path
                  d="M50,5 L65,40 L100,40 L70,60 L85,95 L50,75 L15,95 L30,60 L0,40 L35,40 Z"
                  fill="currentColor"
                />
              </svg>
            </div>

            <!-- Certificate Content -->
            <div class="text-center py-8">
              <!-- Logo -->
              <div class="flex justify-center items-center mb-6">
                <div
                  class="w-16 h-16 bg-indigo-600 rounded-xl flex items-center justify-center mr-3"
                >
                  <span class="text-white font-bold text-2xl">E</span>
                </div>
                <span class="text-gray-900 dark:text-white font-bold text-3xl"
                  >E-edu</span
                >
              </div>

              <!-- Title -->
              <h2
                class="text-4xl font-bold text-indigo-800 dark:text-indigo-300 mb-2 mt-6"
              >
                Certificate of Completion
              </h2>
              <p class="text-gray-600 dark:text-gray-400 text-lg mb-10">
                This certifies that
              </p>

              <!-- Student Name -->
              <h1
                class="text-5xl font-bold text-gray-900 dark:text-white mb-10"
                style="font-family: 'Playfair Display', serif"
              >
                {{ studentName }}
              </h1>

              <!-- Course Details -->
              <p class="text-gray-600 dark:text-gray-400 text-lg mb-4">
                has successfully completed the course
              </p>
              <h3
                class="text-2xl font-semibold text-gray-900 dark:text-white mb-10"
              >
                {{ courseName }}
              </h3>

              <!-- Completion Details -->
              <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12 mt-12">
                <div>
                  <p class="text-gray-500 dark:text-gray-400 text-sm">
                    Date Completed
                  </p>
                  <p class="text-gray-900 dark:text-white font-medium">
                    {{ completionDate }}
                  </p>
                </div>
                <div>
                  <p class="text-gray-500 dark:text-gray-400 text-sm">
                    Duration
                  </p>
                  <p class="text-gray-900 dark:text-white font-medium">
                    {{ courseDuration }} hours
                  </p>
                </div>
                <div>
                  <p class="text-gray-500 dark:text-gray-400 text-sm">
                    Certificate ID
                  </p>
                  <p class="text-gray-900 dark:text-white font-medium">
                    {{ certificateId }}
                  </p>
                </div>
              </div>

              <!-- Signatures -->
              <div class="grid grid-cols-1 md:grid-cols-2 gap-8 mt-16 mb-8">
                <div>
                  <div
                    class="mb-2 border-t-2 border-gray-300 dark:border-gray-600 w-40 mx-auto pt-2"
                  >
                    <p class="text-gray-900 dark:text-white font-medium">
                      Instructor Signature
                    </p>
                  </div>
                  <p class="text-gray-600 dark:text-gray-400">
                    {{ instructorName }}
                  </p>
                </div>
                <div>
                  <div
                    class="mb-2 border-t-2 border-gray-300 dark:border-gray-600 w-40 mx-auto pt-2"
                  >
                    <p class="text-gray-900 dark:text-white font-medium">
                      E-edu Seal
                    </p>
                  </div>
                  <p class="text-gray-600 dark:text-gray-400">
                    {{ issueDate }}
                  </p>
                </div>
              </div>
            </div>
            <!-- Verification Section -->
            <div
              class="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6 mt-8 transition-colors duration-300"
            >
              <h3
                class="text-xl font-semibold text-gray-900 dark:text-white mb-4"
              >
                Verify This Certificate
              </h3>
              <p class="text-gray-600 dark:text-gray-400 mb-4">
                This certificate can be verified by visiting the URL below or
                using the QR code.
              </p>
              <div
                class="flex flex-col md:flex-row items-center justify-between"
              >
                <div class="flex-1 mb-4 md:mb-0">
                  <p class="text-indigo-600 dark:text-indigo-400 break-all">
                    {{ verificationUrl }}
                  </p>
                </div>
                <div class="bg-white p-2 rounded-lg">
                  <img :src="qrCodeUrl" alt="QR Code" class="w-24 h-24" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Share Options -->
      <div
        class="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6 mt-6 transition-colors duration-300"
      >
        <h3 class="text-xl font-semibold text-gray-900 dark:text-white mb-4">
          Share Your Achievement
        </h3>
        <div class="flex flex-wrap gap-4">
          <button
            @click="shareOnLinkedIn"
            class="flex items-center bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors"
          >
            <svg class="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 24 24">
              <path
                d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"
              />
            </svg>
            LinkedIn
          </button>
          <button
            @click="shareOnTwitter"
            class="flex items-center bg-blue-400 hover:bg-blue-500 text-white px-4 py-2 rounded-lg transition-colors"
          >
            <svg class="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 24 24">
              <path
                d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"
              />
            </svg>
            Twitter
          </button>
          <button
            @click="shareOnFacebook"
            class="flex items-center bg-blue-800 hover:bg-blue-900 text-white px-4 py-2 rounded-lg transition-colors"
          >
            <svg class="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 24 24">
              <path
                fill-rule="evenodd"
                d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z"
                clip-rule="evenodd"
              />
            </svg>
            Facebook
          </button>
          <button
            @click="copyLink"
            class="flex items-center bg-gray-600 hover:bg-gray-700 text-white px-4 py-2 rounded-lg transition-colors"
          >
            <svg
              class="w-5 h-5 mr-2"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"
              />
            </svg>
            Copy Link
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: "CertificateView",
  data() {
    return {
      darkMode: false,
      studentName: "Alex Johnson",
      courseName: "Advanced Web Development with Vue.js",
      completionDate: "October 15, 2023",
      courseDuration: "24",
      certificateId: "EEDU-VUE-2023-1082",
      instructorName: "Sarah Williams",
      issueDate: "October 16, 2023",
      verificationUrl:
        "https://e-edu.com/verify-certificate/EEDU-VUE-2023-1082",
      qrCodeUrl:
        "https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=https://e-edu.com/verify-certificate/EEDU-VUE-2023-1082",
    };
  },
  methods: {
    toggleDarkMode() {
      this.darkMode = !this.darkMode;
      if (this.darkMode) {
        document.documentElement.classList.add("dark");
        localStorage.theme = "dark";
      } else {
        document.documentElement.classList.remove("dark");
        localStorage.theme = "light";
      }
    },
    downloadCertificate() {
      // In a real application, this would generate a PDF
      alert(
        "Certificate download functionality would be implemented here. This might generate a PDF version of the certificate."
      );
    },
    shareOnLinkedIn() {
      const url = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(
        this.verificationUrl
      )}`;
      window.open(url, "_blank");
    },
    shareOnTwitter() {
      const text = `I just completed the course "${this.courseName}" on E-edu!`;
      const url = `https://twitter.com/intent/tweet?text=${encodeURIComponent(
        text
      )}&url=${encodeURIComponent(this.verificationUrl)}`;
      window.open(url, "_blank");
    },
    shareOnFacebook() {
      const url = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(
        this.verificationUrl
      )}`;
      window.open(url, "_blank");
    },
    copyLink() {
      navigator.clipboard
        .writeText(this.verificationUrl)
        .then(() => {
          alert("Certificate link copied to clipboard!");
        })
        .catch((err) => {
          console.error("Could not copy text: ", err);
        });
    },
  },
  mounted() {
    // Check for saved dark mode preference
    if (
      localStorage.theme === "dark" ||
      (!("theme" in localStorage) &&
        window.matchMedia("(prefers-color-scheme: dark)").matches)
    ) {
      this.darkMode = true;
      document.documentElement.classList.add("dark");
    } else {
      this.darkMode = false;
      document.documentElement.classList.remove("dark");
    }

    // In a real app, you would fetch certificate data based on URL parameters
    // For demo purposes, we're using hardcoded data
  },
};
</script>

<style>
@import url("https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700&display=swap");
</style>
