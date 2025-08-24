import { createRouter, createWebHistory } from "vue-router";
import Details from '../views/Details.vue';

const routes = [
  { path: "/", component: () => import("../views/Home.vue") },

  // {
  //   path: "/sign-up",
  //   component: () => import("../components/Login/Register.vue"),
  // },
  // { path: "/log-in", component: () => import("../components/Login/Email.vue") },
  // {
  //   path: "/log-in/with-google",
  //   component: () => import("../components/Login/Google.vue"),
  // },
  // { path: '/log-in/forgot-password', component: () => import('../components/Login/ForgotPassword.vue') },
  // { path: '/log-in/phone', component: () => import('../components/Login/Phone.vue') },
  // {
  //   path: "/log-in/with-facebook",
  //   component: () => import("../components/Login/Facebook.vue"),
  // },

  // {
  //   path: "/test",
  //   component: () =>
  //     import(
  //       "../components/Dashboard/students/student_layout/Course-Completing.vue"
  //     ),
  // },
  // {
  //   path: "/test1",
  //   component: () =>
  //     import(
  //       "../components/Dashboard/Students/student_layout/CardCompleting.vue"
  //     ),
  // },

  // student dashboard
  {
    path: "/dashboard",
    component: () => import("../components/dashboard/students/Dashboard.vue"),
    children: [
      {
        path: "/dashboard",
        component: () =>
          import("../components/dashboard/students/student_layout/Overview.vue"),
      },
      {
        path: "/dashboard/course-enrolled",
        component: () =>
          import(
            "../components/Dashboard/students/student_layout/EnrolledCourses.vue"
          ),
      },
      {
        path: "/dashboard/assignments",
        component: () =>
          import(
            "../components/Dashboard/students/student_layout/Assignments.vue"
          ),
      },
      {
        path: "/dashboard/course-qe",
        component: () =>
          import(
            "../components/Dashboard/students/student_layout/QuizzesExams.vue"
          ),
      },
      {
        path: "/dashboard/course-progress",
        component: () =>
          import(
            "../components/Dashboard/students/student_layout/CourseProgress.vue"
          ),
      },
      {
        path: "/dashboard/calendar",
        component: () =>
          import("../components/Dashboard/students/student_layout/Calendar.vue"),
      },
      {
        path: "/dashboard/conversations",
        component: () =>
          import(
            "../components/Dashboard/students/student_layout/Conversation.vue"
          ),
      },
      {
        path: "/dashboard/certificates",
        component: () =>
          import(
            "../components/Dashboard/students/student_layout/Certificates.vue"
          ),
      },
      {
        path: "/dashboard/bookmarks",
        component: () =>
          import(
            "../components/Dashboard/students/student_layout/Bookmarks.vue"
          ),
      },
      {
        path: "/dashboard/help",
        component: () =>
          import(
            "../components/Dashboard/students/student_layout/Help&Support.vue"
          ),
      },
      {
        path: "/dashboard/account",
        component: () =>
          import(
            "../components/Dashboard/students/student_layout/AccountSettings.vue"
          ),
      },
    ],
  },
  // head
  {
    path: "/courses/:courseId",
    component: () =>
      import(
        "../components/dashboard/students/student_layout/Course-Completing.vue"
      ),
    props: true, // Enable props to pass route params as props
  },
  {
    path: "/docs",
    component: () => import("../views/Docs.vue"),
  },
  {
    path: "/certificates",
    component: () => import("../views/Certificates.vue"),
  },
  {
    path: "/notifications",
    component: () => import("../views/Notifications.vue"),
  },
  { path: '/details/:id', name: 'Details', component: Details, props: true },
  {
    path: "/payments_card",
    component: () => import("../views/PaymentsCard.vue"),
  },
  

  // instructor dashboard
  {
    path: "/instructor",
    component: () => import("../components/dashboard/instructor/Dashboard.vue"),
    children: [
      {
        path: "/instructor",
        component: () =>
          import(
            "../components/Dashboard/Instructor/instructor_layout/Overview.vue"
          ),
      },
      {
        path: "/instructor/students",
        component: () =>
          import(
            "../components/Dashboard/Instructor/instructor_layout/Students.vue"
          ),
      },
      {
        path: "/instructor/courses",
        component: () =>
          import(
            "../components/Dashboard/Instructor/instructor_layout/Courses.vue"
          ),
      },
      {
        path: "/instructor/assignments",
        component: () =>
          import(
            "../components/Dashboard/Instructor/instructor_layout/Assignments.vue"
          ),
      },
      {
        path: "/instructor/analytics",
        component: () =>
          import(
            "../components/Dashboard/Instructor/instructor_layout/Analytics.vue"
          ),
      },
      {
        path: "/instructor/certificates",
        component: () =>
          import(
            "../components/Dashboard/Instructor/instructor_layout/Certificates.vue"
          ),
      },
      {
        path: "/instructor/settings",
        component: () =>
          import(
            "../components/Dashboard/Instructor/instructor_layout/Settings.vue"
          ),
      },
      {
        path: "/instructor/helps",
        component: () =>
          import(
            "../components/Dashboard/Instructor/instructor_layout/HelpCenter.vue"
          ),
      },
    ],
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;
