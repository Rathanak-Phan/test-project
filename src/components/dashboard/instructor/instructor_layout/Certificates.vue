<template>
  <div class="min-h-screen bg-gray-50 dark:bg-gray-900">
    <!-- Header Section -->
    <div class="bg-white dark:bg-gray-800 shadow-sm border-b dark:border-gray-700">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex justify-between items-center py-6">
          <div>
            <h1 class="text-3xl font-bold text-gray-900 dark:text-white">Certificates</h1>
            <p class="text-gray-600 dark:text-gray-300 mt-1">Manage and issue course completion certificates</p>
          </div>
          <button
            @click="showIssueModal = true"
            class="bg-blue-600 dark:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 dark:hover:bg-blue-800 transition-colors flex items-center"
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
                d="M12 4v16m8-8H4"
              ></path>
            </svg>
            Issue Certificate
          </button>
        </div>
      </div>
    </div>

    <!-- Navigation Tabs -->
    <div class="bg-white dark:bg-gray-800 border-b dark:border-gray-700">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <nav class="flex space-x-8">
          <button
            v-for="tab in tabs"
            :key="tab.id"
            @click="activeTab = tab.id"
            :class="[
              'py-4 px-1 border-b-2 font-medium text-sm transition-colors',
              activeTab === tab.id
                ? 'border-blue-500 text-blue-600 dark:text-blue-400 dark:border-blue-400'
                : 'border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300 hover:border-gray-300 dark:hover:border-gray-600',
            ]"
          >
            {{ tab.name }}
          </button>
        </nav>
      </div>
    </div>

    <!-- Content Area -->
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <!-- Certificates List -->
      <div v-if="activeTab === 'issued'" class="space-y-6">
        <div class="flex justify-between items-center">
          <h2 class="text-2xl font-bold text-gray-900 dark:text-white">
            Issued Certificates ({{ filteredCertificates.length }})
          </h2>
          <div class="flex space-x-4">
            <select
              v-model="filterCourse"
              class="border border-gray-300 dark:border-gray-600 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
            >
              <option value="">All Courses</option>
              <option
                v-for="course in courses"
                :key="course.id"
                :value="course.title"
              >
                {{ course.title }}
              </option>
            </select>
            <input
              v-model="searchTerm"
              type="text"
              placeholder="Search certificates..."
              class="border border-gray-300 dark:border-gray-600 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
            />
          </div>
        </div>

        <!-- Certificates Table -->
        <div class="bg-white dark:bg-gray-800 rounded-lg shadow overflow-hidden border dark:border-gray-700">
          <table class="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
            <thead class="bg-gray-50 dark:bg-gray-700">
              <tr>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  Student
                </th>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  Course
                </th>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  Issued On
                </th>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  Status
                </th>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody class="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
              <tr v-for="certificate in filteredCertificates" :key="certificate.id">
                <td class="px-6 py-4 whitespace-nowrap">
                  <div class="flex items-center">
                    <div class="flex-shrink-0 h-10 w-10">
                      <img
                        class="h-10 w-10 rounded-full"
                        :src="certificate.student.avatar"
                        alt=""
                      />
                    </div>
                    <div class="ml-4">
                      <div class="text-sm font-medium text-gray-900 dark:text-white">
                        {{ certificate.student.name }}
                      </div>
                      <div class="text-sm text-gray-500 dark:text-gray-400">
                        {{ certificate.student.email }}
                      </div>
                    </div>
                  </div>
                </td>
                <td class="px-6 py-4 whitespace-nowrap">
                  <div class="text-sm text-gray-900 dark:text-white">{{ certificate.course.title }}</div>
                  <div class="text-sm text-gray-500 dark:text-gray-400">
                    Completed on {{ formatDate(certificate.completionDate) }}
                  </div>
                </td>
                <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">
                  {{ formatDate(certificate.issueDate) }}
                </td>
                <td class="px-6 py-4 whitespace-nowrap">
                  <span
                    class="capitalize px-2 py-1 rounded-full text-xs"
                    :class="{
                      'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200':
                        certificate.status === 'verified',
                      'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200': certificate.status === 'pending',
                      'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200': certificate.status === 'revoked',
                    }"
                  >
                    {{ certificate.status }}
                  </span>
                </td>
                <td class="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                  <button
                    class="text-blue-600 dark:text-blue-400 hover:text-blue-900 dark:hover:text-blue-300 mr-4"
                    @click="viewCertificate(certificate.id)"
                  >
                    View
                  </button>
                  <button
                    class="text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-300 mr-4"
                    @click="downloadCertificate(certificate.id)"
                  >
                    Download
                  </button>
                  <button
                    v-if="certificate.status !== 'revoked'"
                    class="text-red-600 dark:text-red-400 hover:text-red-900 dark:hover:text-red-300"
                    @click="revokeCertificate(certificate.id)"
                  >
                    Revoke
                  </button>
                  <button
                    v-else
                    class="text-green-600 dark:text-green-400 hover:text-green-900 dark:hover:text-green-300"
                    @click="reinstateCertificate(certificate.id)"
                  >
                    Reinstate
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
          <div class="px-6 py-4 border-t dark:border-gray-700 flex justify-between items-center">
            <div class="text-sm text-gray-500 dark:text-gray-400">
              Showing <span class="font-medium">1</span> to <span class="font-medium">10</span> of <span class="font-medium">{{ filteredCertificates.length }}</span> certificates
            </div>
            <div class="flex space-x-2">
              <button
                class="px-3 py-1 border border-gray-300 dark:border-gray-600 rounded-lg text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700"
              >
                Previous
              </button>
              <button
                class="px-3 py-1 border border-gray-300 dark:border-gray-600 rounded-lg text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700"
              >
                Next
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- Templates Tab -->
      <div v-if="activeTab === 'templates'" class="space-y-6">
        <div class="flex justify-between items-center">
          <h2 class="text-2xl font-bold text-gray-900 dark:text-white">Certificate Templates</h2>
          <button
            @click="showTemplateModal = true"
            class="bg-green-600 dark:bg-green-700 text-white px-4 py-2 rounded-lg hover:bg-green-700 dark:hover:bg-green-800 transition-colors flex items-center"
          >
            <svg
              class="w-4 h-4 mr-2"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M12 4v16m8-8H4"
              ></path>
            </svg>
            New Template
          </button>
        </div>

        <!-- Templates Grid -->
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div
            v-for="template in templates"
            :key="template.id"
            class="bg-white dark:bg-gray-800 rounded-lg shadow-md hover:shadow-lg transition-shadow border dark:border-gray-700 overflow-hidden"
          >
            <div class="relative">
              <div class="aspect-[4/3] bg-gray-100 dark:bg-gray-700 flex items-center justify-center">
                <div class="text-center p-4">
                  <div class="text-lg font-bold text-gray-800 dark:text-white mb-2">{{ template.name }}</div>
                  <div class="text-sm text-gray-600 dark:text-gray-300">Preview of certificate design</div>
                </div>
              </div>
              <div
                v-if="template.isDefault"
                class="absolute top-2 right-2 bg-blue-600 text-white text-xs px-2 py-1 rounded-full"
              >
                Default
              </div>
            </div>
            <div class="p-4">
              <div class="flex justify-between items-center mb-3">
                <span class="text-sm text-gray-600 dark:text-gray-300">
                  Used {{ template.usageCount }} times
                </span>
                <span
                  class="text-xs px-2 py-1 rounded-full"
                  :class="{
                    'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200': template.status === 'active',
                    'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300': template.status === 'draft',
                  }"
                >
                  {{ template.status }}
                </span>
              </div>
              <div class="flex space-x-2">
                <button
                  class="flex-1 bg-blue-600 dark:bg-blue-700 text-white py-2 px-4 rounded-lg hover:bg-blue-700 dark:hover:bg-blue-800 transition-colors text-sm"
                  @click="editTemplate(template.id)"
                >
                  Edit
                </button>
                <button
                  v-if="!template.isDefault"
                  class="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors text-sm"
                  @click="setAsDefault(template.id)"
                >
                  Set Default
                </button>
                <button
                  class="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                  @click="showTemplateOptions(template.id)"
                >
                  <svg
                    class="w-4 h-4 text-gray-700 dark:text-gray-300"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z"
                    ></path>
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Issue Certificate Modal -->
    <div
      v-if="showIssueModal"
      class="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50"
    >
      <div
        class="relative top-20 mx-auto p-5 border w-96 shadow-lg rounded-md bg-white dark:bg-gray-800"
      >
        <div class="mt-3">
          <h3 class="text-lg font-medium text-gray-900 dark:text-white mb-4">
            Issue New Certificate
          </h3>
          <form @submit.prevent="issueCertificate" class="space-y-4">
            <div>
              <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1"
                >Student</label
              >
              <select
                v-model="newCertificate.studentId"
                required
                class="w-full border border-gray-300 dark:border-gray-600 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
              >
                <option value="">Select a student</option>
                <option
                  v-for="student in students"
                  :key="student.id"
                  :value="student.id"
                >
                  {{ student.name }} ({{ student.email }})
                </option>
              </select>
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1"
                >Course</label
              >
              <select
                v-model="newCertificate.courseId"
                required
                class="w-full border border-gray-300 dark:border-gray-600 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
              >
                <option value="">Select a course</option>
                <option
                  v-for="course in courses"
                  :key="course.id"
                  :value="course.id"
                >
                  {{ course.title }}
                </option>
              </select>
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1"
                >Completion Date</label
              >
              <input
                v-model="newCertificate.completionDate"
                type="date"
                required
                class="w-full border border-gray-300 dark:border-gray-600 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
              />
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1"
                >Template</label
              >
              <select
                v-model="newCertificate.templateId"
                required
                class="w-full border border-gray-300 dark:border-gray-600 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
              >
                <option value="">Select a template</option>
                <option
                  v-for="template in templates"
                  :key="template.id"
                  :value="template.id"
                >
                  {{ template.name }} ({{ template.isDefault ? 'Default' : '' }})
                </option>
              </select>
            </div>
            <div class="flex justify-end space-x-3 pt-4">
              <button
                type="button"
                @click="showIssueModal = false"
                class="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                class="px-4 py-2 bg-blue-600 dark:bg-blue-700 text-white rounded-lg hover:bg-blue-700 dark:hover:bg-blue-800 transition-colors"
              >
                Issue Certificate
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>

    <!-- Template Modal -->
    <div
      v-if="showTemplateModal"
      class="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50"
    >
      <div
        class="relative top-20 mx-auto p-5 border w-full max-w-4xl shadow-lg rounded-md bg-white dark:bg-gray-800"
      >
        <div class="flex justify-between items-start">
          <div>
            <h3 class="text-lg font-medium text-gray-900 dark:text-white">
              {{ editingTemplate ? 'Edit Template' : 'New Template' }}
            </h3>
            <p class="text-sm text-gray-500 dark:text-gray-400 mt-1">
              Design your certificate template
            </p>
          </div>
          <button
            @click="showTemplateModal = false"
            class="text-gray-400 hover:text-gray-500 dark:hover:text-gray-300"
          >
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div class="mt-6 grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div class="lg:col-span-2">
            <div class="bg-gray-50 dark:bg-gray-700 rounded-lg border border-gray-300 dark:border-gray-600 p-4">
              <!-- Template Designer Area -->
              <div class="aspect-[4/3] bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 flex items-center justify-center">
                <div class="text-center p-8">
                  <div class="text-3xl font-bold text-gray-900 dark:text-white mb-4">Certificate of Completion</div>
                  <div class="text-xl text-gray-700 dark:text-gray-300 mb-6">This is awarded to</div>
                  <div class="text-2xl font-bold text-blue-600 dark:text-blue-400 mb-6 border-b-2 border-blue-400 pb-2 px-12 inline-block">
                    [Student Name]
                  </div>
                  <div class="text-lg text-gray-700 dark:text-gray-300 mb-8">for successfully completing</div>
                  <div class="text-xl font-bold text-gray-900 dark:text-white mb-8">[Course Title]</div>
                  <div class="flex justify-between text-sm text-gray-600 dark:text-gray-400">
                    <div>Completion Date: [Date]</div>
                    <div>Certificate ID: [ID]</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div class="space-y-6">
            <div>
              <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Template Name</label>
              <input
                v-model="templateForm.name"
                type="text"
                required
                class="w-full border border-gray-300 dark:border-gray-600 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
                placeholder="Enter template name"
              />
            </div>

            <div>
              <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Status</label>
              <select
                v-model="templateForm.status"
                class="w-full border border-gray-300 dark:border-gray-600 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
              >
                <option value="active">Active</option>
                <option value="draft">Draft</option>
              </select>
            </div>

            <div>
              <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Background Color</label>
              <input
                v-model="templateForm.backgroundColor"
                type="color"
                class="w-full h-10 border border-gray-300 dark:border-gray-600 rounded-lg"
              />
            </div>

            <div>
              <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Text Color</label>
              <input
                v-model="templateForm.textColor"
                type="color"
                class="w-full h-10 border border-gray-300 dark:border-gray-600 rounded-lg"
              />
            </div>

            <div>
              <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Accent Color</label>
              <input
                v-model="templateForm.accentColor"
                type="color"
                class="w-full h-10 border border-gray-300 dark:border-gray-600 rounded-lg"
              />
            </div>

            <div class="pt-4">
              <button
                type="button"
                @click="saveTemplate"
                class="w-full px-4 py-2 bg-blue-600 dark:bg-blue-700 text-white rounded-lg hover:bg-blue-700 dark:hover:bg-blue-800 transition-colors"
              >
                {{ editingTemplate ? 'Update Template' : 'Create Template' }}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Certificate Preview Modal -->
    <div
      v-if="showPreviewModal"
      class="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50"
    >
      <div
        class="relative top-20 mx-auto p-5 border w-full max-w-4xl shadow-lg rounded-md bg-white dark:bg-gray-800"
      >
        <div class="flex justify-between items-start">
          <div>
            <h3 class="text-lg font-medium text-gray-900 dark:text-white">
              Certificate Preview
            </h3>
            <p class="text-sm text-gray-500 dark:text-gray-400 mt-1">
              ID: {{ previewCertificate?.certificateId }}
            </p>
          </div>
          <button
            @click="showPreviewModal = false"
            class="text-gray-400 hover:text-gray-500 dark:hover:text-gray-300"
          >
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div class="mt-6">
          <!-- Certificate Display -->
          <div class="bg-white border-2 border-gray-300 shadow-lg">
            <div class="aspect-[4/3] flex items-center justify-center p-8" :style="{ backgroundColor: previewTemplate?.backgroundColor || '#ffffff' }">
              <div class="text-center">
                <div class="text-3xl font-bold mb-4" :style="{ color: previewTemplate?.textColor || '#000000' }">
                  Certificate of Completion
                </div>
                <div class="text-xl mb-6" :style="{ color: previewTemplate?.textColor || '#000000' }">
                  This is awarded to
                </div>
                <div
                  class="text-2xl font-bold mb-6 border-b-2 inline-block px-12 pb-2"
                  :style="{
                    color: previewTemplate?.accentColor || '#3B82F6',
                    borderColor: previewTemplate?.accentColor || '#3B82F6'
                  }"
                >
                  {{ previewCertificate?.student.name || '[Student Name]' }}
                </div>
                <div class="text-lg mb-8" :style="{ color: previewTemplate?.textColor || '#000000' }">
                  for successfully completing
                </div>
                <div class="text-xl font-bold mb-8" :style="{ color: previewTemplate?.textColor || '#000000' }">
                  {{ previewCertificate?.course.title || '[Course Title]' }}
                </div>
                <div class="flex justify-between text-sm" :style="{ color: previewTemplate?.textColor || '#000000' }">
                  <div>Completion Date: {{ previewCertificate ? formatDate(previewCertificate.completionDate) : '[Date]' }}</div>
                  <div>Certificate ID: {{ previewCertificate?.certificateId || '[ID]' }}</div>
                </div>
              </div>
            </div>
          </div>

          <div class="mt-6 flex justify-end space-x-3">
            <button
              @click="showPreviewModal = false"
              class="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
            >
              Close
            </button>
            <button
              @click="downloadCertificate(previewCertificate?.id)"
              class="px-4 py-2 bg-blue-600 dark:bg-blue-700 text-white rounded-lg hover:bg-blue-700 dark:hover:bg-blue-800 transition-colors"
            >
              Download PDF
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from "vue";

// Tab navigation
const activeTab = ref("issued");
const tabs = [
  { id: "issued", name: "Issued Certificates" },
  { id: "templates", name: "Templates" },
];

// Sample data
const certificates = ref([
  {
    id: "CERT-2023-001",
    student: {
      id: 1,
      name: "John Doe",
      email: "john@example.com",
      avatar: "https://randomuser.me/api/portraits/men/1.jpg",
    },
    course: {
      id: 1,
      title: "Introduction to Web Development",
    },
    completionDate: "2023-05-15",
    issueDate: "2023-05-20",
    templateId: 1,
    status: "verified",
  },
  {
    id: "CERT-2023-002",
    student: {
      id: 2,
      name: "Jane Smith",
      email: "jane@example.com",
      avatar: "https://randomuser.me/api/portraits/women/1.jpg",
    },
    course: {
      id: 2,
      title: "Advanced React Concepts",
    },
    completionDate: "2023-06-10",
    issueDate: "2023-06-15",
    templateId: 2,
    status: "verified",
  },
  {
    id: "CERT-2023-003",
    student: {
      id: 3,
      name: "Robert Johnson",
      email: "robert@example.com",
      avatar: "https://randomuser.me/api/portraits/men/2.jpg",
    },
    course: {
      id: 3,
      title: "Digital Marketing Fundamentals",
    },
    completionDate: "2023-04-22",
    issueDate: "2023-04-25",
    templateId: 1,
    status: "revoked",
  },
  {
    id: "CERT-2023-004",
    student: {
      id: 4,
      name: "Emily Davis",
      email: "emily@example.com",
      avatar: "https://randomuser.me/api/portraits/women/2.jpg",
    },
    course: {
      id: 4,
      title: "Data Science with Python",
    },
    completionDate: "2023-07-05",
    issueDate: "2023-07-10",
    templateId: 3,
    status: "pending",
  },
]);

const templates = ref([
  {
    id: 1,
    name: "Classic Blue",
    backgroundColor: "#ffffff",
    textColor: "#000000",
    accentColor: "#3B82F6",
    status: "active",
    isDefault: true,
    usageCount: 42,
  },
  {
    id: 2,
    name: "Elegant Dark",
    backgroundColor: "#1F2937",
    textColor: "#F3F4F6",
    accentColor: "#8B5CF6",
    status: "active",
    isDefault: false,
    usageCount: 18,
  },
  {
    id: 3,
    name: "Modern Green",
    backgroundColor: "#ECFDF5",
    textColor: "#064E3B",
    accentColor: "#10B981",
    status: "draft",
    isDefault: false,
    usageCount: 5,
  },
]);

const courses = ref([
  { id: 1, title: "Introduction to Web Development" },
  { id: 2, title: "Advanced React Concepts" },
  { id: 3, title: "Digital Marketing Fundamentals" },
  { id: 4, title: "Data Science with Python" },
]);

const students = ref([
  { id: 1, name: "John Doe", email: "john@example.com" },
  { id: 2, name: "Jane Smith", email: "jane@example.com" },
  { id: 3, name: "Robert Johnson", email: "robert@example.com" },
  { id: 4, name: "Emily Davis", email: "emily@example.com" },
  { id: 5, name: "Michael Wilson", email: "michael@example.com" },
]);

// Filtering and search
const filterCourse = ref("");
const searchTerm = ref("");
const filteredCertificates = computed(() => {
  let filtered = certificates.value;

  if (searchTerm.value) {
    const term = searchTerm.value.toLowerCase();
    filtered = filtered.filter(
      (cert) =>
        cert.student.name.toLowerCase().includes(term) ||
        cert.student.email.toLowerCase().includes(term) ||
        cert.course.title.toLowerCase().includes(term) ||
        cert.id.toLowerCase().includes(term)
    );
  }

  if (filterCourse.value) {
    filtered = filtered.filter(
      (cert) => cert.course.title === filterCourse.value
    );
  }

  return filtered;
});

// Certificate actions
const showIssueModal = ref(false);
const newCertificate = ref({
  studentId: "",
  courseId: "",
  completionDate: "",
  templateId: "",
});

const issueCertificate = () => {
  const student = students.value.find(s => s.id === parseInt(newCertificate.value.studentId));
  const course = courses.value.find(c => c.id === parseInt(newCertificate.value.courseId));
  const template = templates.value.find(t => t.id === parseInt(newCertificate.value.templateId));

  if (student && course && template) {
    const newCert = {
      id: `CERT-${new Date().getFullYear()}-${certificates.value.length + 1000}`,
      student,
      course,
      completionDate: newCertificate.value.completionDate,
      issueDate: new Date().toISOString().split('T')[0],
      templateId: template.id,
      status: "verified",
    };

    certificates.value.unshift(newCert);
    showIssueModal.value = false;
    newCertificate.value = {
      studentId: "",
      courseId: "",
      completionDate: "",
      templateId: "",
    };

    // Update template usage count
    template.usageCount += 1;
  }
};

const revokeCertificate = (certificateId: string) => {
  const cert = certificates.value.find(c => c.id === certificateId);
  if (cert) {
    cert.status = "revoked";
  }
};

const reinstateCertificate = (certificateId: string) => {
  const cert = certificates.value.find(c => c.id === certificateId);
  if (cert) {
    cert.status = "verified";
  }
};

const showPreviewModal = ref(false);
const previewCertificate = ref<any>(null);
const previewTemplate = ref<any>(null);

const viewCertificate = (certificateId: string) => {
  previewCertificate.value = certificates.value.find(c => c.id === certificateId);
  if (previewCertificate.value) {
    previewTemplate.value = templates.value.find(t => t.id === previewCertificate.value.templateId);
    showPreviewModal.value = true;
  }
};

const downloadCertificate = (certificateId: string) => {
  console.log("Downloading certificate:", certificateId);
  // In a real app, this would generate and download a PDF
  alert("Certificate download would start here");
};

// Template management
const showTemplateModal = ref(false);
const editingTemplate = ref(false);
const templateForm = ref({
  id: 0,
  name: "",
  backgroundColor: "#ffffff",
  textColor: "#000000",
  accentColor: "#3B82F6",
  status: "active",
});

const editTemplate = (templateId: number) => {
  const template = templates.value.find(t => t.id === templateId);
  if (template) {
    templateForm.value = { ...template };
    editingTemplate.value = true;
    showTemplateModal.value = true;
  }
};

const saveTemplate = () => {
  if (editingTemplate.value) {
    const index = templates.value.findIndex(t => t.id === templateForm.value.id);
    if (index !== -1) {
      templates.value[index] = { ...templateForm.value };
    }
  } else {
    const newTemplate = {
      ...templateForm.value,
      id: Math.max(...templates.value.map(t => t.id)) + 1,
      isDefault: false,
      usageCount: 0,
    };
    templates.value.push(newTemplate);
  }
  showTemplateModal.value = false;
  templateForm.value = {
    id: 0,
    name: "",
    backgroundColor: "#ffffff",
    textColor: "#000000",
    accentColor: "#3B82F6",
    status: "active",
  };
  editingTemplate.value = false;
};

const setAsDefault = (templateId: number) => {
  templates.value.forEach(t => {
    t.isDefault = t.id === templateId;
  });
};

const showTemplateOptions = (templateId: number) => {
  console.log("Show options for template:", templateId);
  // In a real app, this would show a dropdown menu with options
};

// Utility functions
const formatDate = (dateString: string) => {
  const options: Intl.DateTimeFormatOptions = { year: 'numeric', month: 'short', day: 'numeric' };
  return new Date(dateString).toLocaleDateString(undefined, options);
};

// Initialize with some sample data
onMounted(() => {
  // Set today's date as default completion date
  const today = new Date();
  newCertificate.value.completionDate = today.toISOString().split('T')[0];
});
</script>