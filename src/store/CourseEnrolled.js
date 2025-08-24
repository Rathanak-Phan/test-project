import { defineStore } from 'pinia';

export const useCourseStore = defineStore('course', {
  state: () => ({
    enrolledCourses: [
      {
        id: 1,
        title: 'Web Development',
        description: 'Learn how to build websites from scratch.',
        progress: 75,
        image: 'https://tse3.mm.bing.net/th/id/OIP.tGsSm0QJIdCPv6fzbkYrgwHaEc?r=0&rs=1&pid=ImgDetMain&o=7&rm=3',
        lessons: [
          { id: 1, title: 'HTML Basics', description: 'Introduction to HTML', duration: '10:00', views: 300, completed: true },
          { id: 2, title: 'CSS Fundamentals', description: 'Styling with CSS', duration: '15:00', views: 250, completed: false },
          { id: 3, title: 'JavaScript Essentials', description: 'Getting started with JavaScript', duration: '20:00', views: 150, completed: false },
        ],
        materials: [
          { id: 1, title: 'HTML Guide', description: 'HTML reference', size: '1.2 MB', viewed: true },
          { id: 2, title: 'CSS Tricks', description: 'Advanced CSS techniques', size: '2.5 MB', viewed: false },
          { id: 3, title: 'JavaScript Basics', description: 'JavaScript reference', size: '1.8 MB', viewed: true },
          { id: 4, title: 'Responsive Design', description: 'Creating responsive layouts', size: '1.5 MB', viewed: false },
          { id: 5, title: 'JavaScript Libraries', description: 'Popular JavaScript libraries', size: '2.0 MB', viewed: false },
        ],
        assignments: [
          { id: 1, title: 'Build a Homepage', description: 'Create a homepage using HTML/CSS', dueDate: '2023-06-10', status: 'Pending' },
          { id: 2, title: 'Style a Form', description: 'Style a contact form using CSS', dueDate: '2023-06-15', status: 'Completed' },
          { id: 3, title: 'JavaScript Quiz', description: 'Complete the JavaScript quiz', dueDate: '2023-06-20', status: 'In Progress' },
          { id: 4, title: 'Responsive Design Project', description: 'Create a responsive webpage', dueDate: '2023-06-25', status: 'Pending' },
          { id: 5, title: 'JavaScript Libraries Project', description: 'Use a JS library in a project', dueDate: '2023-06-30', status: 'Pending' },
        ],
        quizzes: [
          { id: 1, title: 'HTML Quiz', description: 'Test HTML knowledge', status: 'Not Started', score: 0 },
          { id: 2, title: 'CSS Quiz', description: 'Test CSS knowledge', status: 'In Progress', score: 50 },
          { id: 3, title: 'JavaScript Quiz', description: 'Test JavaScript knowledge', status: 'Completed', score: 80 },
          { id: 4, title: 'Responsive Design Quiz', description: 'Test responsive design knowledge', status: 'Not Started', score: 0 },
          { id: 5, title: 'JavaScript Libraries Quiz', description: 'Test JS libraries knowledge', status: 'Not Started', score: 0 },
          { id: 6, title: 'Advanced CSS Quiz', description: 'Test advanced CSS knowledge', status: 'Not Started', score: 0 },
          { id: 7, title: 'JavaScript Frameworks Quiz', description: 'Test JS frameworks knowledge', status: 'Not Started', score: 0 },
        ],
      },
      {
        id: 2,
        title: 'UI & UX Design',
        description: 'Master user interfaces and experiences.',
        progress: 100,
        image: 'https://tse3.mm.bing.net/th/id/OIP.etIadTPzdTNcT0_GDO62zAHaE8?r=0&rs=1&pid=ImgDetMain&o=7&rm=3',
        lessons: [
          { id: 1, title: 'UX Principles', description: 'Introduction to UX', duration: '12:00', views: 200, completed: true },
        ],
        materials: [
          { id: 1, title: 'HTML Guide', description: 'HTML reference', size: '1.2 MB', viewed: true },
          { id: 2, title: 'CSS Tricks', description: 'Advanced CSS techniques', size: '2.5 MB', viewed: false },
          { id: 3, title: 'JavaScript Basics', description: 'JavaScript reference', size: '1.8 MB', viewed: true },
          { id: 4, title: 'Responsive Design', description: 'Creating responsive layouts', size: '1.5 MB', viewed: false },
          { id: 5, title: 'JavaScript Libraries', description: 'Popular JavaScript libraries', size: '2.0 MB', viewed: false },
        ],
        assignments: [
          { id: 1, title: 'Build a Homepage', description: 'Create a homepage using HTML/CSS', dueDate: '2023-06-10', status: 'Pending' },
          { id: 2, title: 'Style a Form', description: 'Style a contact form using CSS', dueDate: '2023-06-15', status: 'Completed' },
          { id: 3, title: 'JavaScript Quiz', description: 'Complete the JavaScript quiz', dueDate: '2023-06-20', status: 'In Progress' },
          { id: 4, title: 'Responsive Design Project', description: 'Create a responsive webpage', dueDate: '2023-06-25', status: 'Pending' },
          { id: 5, title: 'JavaScript Libraries Project', description: 'Use a JS library in a project', dueDate: '2023-06-30', status: 'Pending' },
        ],
        quizzes: [
          { id: 1, title: 'HTML Quiz', description: 'Test HTML knowledge', status: 'Not Started', score: 0 },
          { id: 2, title: 'CSS Quiz', description: 'Test CSS knowledge', status: 'In Progress', score: 50 },
          { id: 3, title: 'JavaScript Quiz', description: 'Test JavaScript knowledge', status: 'Completed', score: 80 },
          { id: 4, title: 'Responsive Design Quiz', description: 'Test responsive design knowledge', status: 'Not Started', score: 0 },
          { id: 5, title: 'JavaScript Libraries Quiz', description: 'Test JS libraries knowledge', status: 'Not Started', score: 0 },
          { id: 6, title: 'Advanced CSS Quiz', description: 'Test advanced CSS knowledge', status: 'Not Started', score: 0 },
          { id: 7, title: 'JavaScript Frameworks Quiz', description: 'Test JS frameworks knowledge', status: 'Not Started', score: 0 },
        ],
      },
      {
        id: 3,
        title: 'Data Science',
        description: 'Analyze data and gain insights.',
        progress: 50,
        image: 'https://www.constructionplacements.com/wp-content/uploads/2021/06/Data-Science-Career-and-Jobs-in-2021.jpg',
        lessons: [
          { id: 1, title: 'Data Analysis', description: 'Introduction to data analysis', duration: '20:00', views: 100, completed: false },
        ],
        materials: [
          { id: 1, title: 'HTML Guide', description: 'HTML reference', size: '1.2 MB', viewed: true },
          { id: 2, title: 'CSS Tricks', description: 'Advanced CSS techniques', size: '2.5 MB', viewed: false },
          { id: 3, title: 'JavaScript Basics', description: 'JavaScript reference', size: '1.8 MB', viewed: true },
          { id: 4, title: 'Responsive Design', description: 'Creating responsive layouts', size: '1.5 MB', viewed: false },
          { id: 5, title: 'JavaScript Libraries', description: 'Popular JavaScript libraries', size: '2.0 MB', viewed: false },
        ],
        assignments: [
          { id: 1, title: 'Build a Homepage', description: 'Create a homepage using HTML/CSS', dueDate: '2023-06-10', status: 'Pending' },
          { id: 2, title: 'Style a Form', description: 'Style a contact form using CSS', dueDate: '2023-06-15', status: 'Completed' },
          { id: 3, title: 'JavaScript Quiz', description: 'Complete the JavaScript quiz', dueDate: '2023-06-20', status: 'In Progress' },
          { id: 4, title: 'Responsive Design Project', description: 'Create a responsive webpage', dueDate: '2023-06-25', status: 'Pending' },
          { id: 5, title: 'JavaScript Libraries Project', description: 'Use a JS library in a project', dueDate: '2023-06-30', status: 'Pending' },
        ],
        quizzes: [
          { id: 1, title: 'HTML Quiz', description: 'Test HTML knowledge', status: 'Not Started', score: 0 },
          { id: 2, title: 'CSS Quiz', description: 'Test CSS knowledge', status: 'In Progress', score: 50 },
          { id: 3, title: 'JavaScript Quiz', description: 'Test JavaScript knowledge', status: 'Completed', score: 80 },
          { id: 4, title: 'Responsive Design Quiz', description: 'Test responsive design knowledge', status: 'Not Started', score: 75 },
        ],
      },
      {
        id: 4,
        title: 'Machine Learning',
        description: 'Build predictive models.',
        progress: 75,
        image: 'https://tse4.mm.bing.net/th/id/OIP.HRSR56HHKCUHVQ4zuCD1zAHaEQ?r=0&rs=1&pid=ImgDetMain&o=7&rm=3',
        lessons: [
          { id: 1, title: 'Introduction to ML', description: 'Introduction to machine learning', duration: '15:00', views: 150, completed: false },
        ],
        materials: [
          { id: 1, title: 'ABCD Guide', description: 'HTML reference', size: '1.2 MB', viewed: true },
          { id: 2, title: 'CSS Tricks', description: 'Advanced CSS techniques', size: '2.5 MB', viewed: false }, 
        ],
        assignments: [
          { id: 1, title: 'Build a Homepage', description: 'Create a homepage using HTML/CSS', dueDate: '2023-06-10', status: 'Pending' },
          { id: 2, title: 'Style a Form', description: 'Style a contact form using CSS', dueDate: '2023-06-15', status: 'Completed' }, 
        ],
        quizzes: [
          { id: 1, title: 'HTML Quiz', description: 'Test HTML knowledge', status: 'Not Started', score: 0 },
          { id: 2, title: 'CSS Quiz', description: 'Test CSS knowledge', status: 'In Progress', score: 50 }, 
        ] 
      },
      {
        id: 5,
        title: 'Cloud Computing',
        description: 'Deploy and manage applications in the cloud.',
        progress: 25,
        image: 'https://tse2.mm.bing.net/th/id/OIP.f8tV4gHbPt2h4eMm-5Mo9AHaEK?r=0&rs=1&pid=ImgDetMain&o=7&rm=3',
        lessons: [
          { id: 1, title: 'AWS Essentials', description: 'Introduction to Amazon Web Services', duration: '18:00', views: 200, completed: false },
          { id: 2, title: 'Azure Fundamentals', description: 'Getting started with Microsoft Azure', duration: '22:00', views: 180, completed: false },
          { id: 3, title: 'Google Cloud Basics', description: 'Introduction to Google Cloud Platform', duration: '25:00', views: 150, completed: false },],
        materials: [
          { id: 1, title: 'HTML Guide', description: 'HTML reference', size: '1.2 MB', viewed: true },
          { id: 2, title: 'CSS Tricks', description: 'Advanced CSS techniques', size: '2.5 MB', viewed: false },
          { id: 3, title: 'JavaScript Basics', description: 'JavaScript reference', size: '1.8 MB', viewed: true },
          { id: 4, title: 'Responsive Design', description: 'Creating responsive layouts', size: '1.5 MB', viewed: false }, 
        ],
        assignments: [
          { id: 1, title: 'Build a Homepage', description: 'Create a homepage using HTML/CSS', dueDate: '2023-06-10', status: 'Pending' },
          { id: 2, title: 'Style a Form', description: 'Style a contact form using CSS', dueDate: '2023-06-15', status: 'Completed' },
          { id: 3, title: 'JavaScript Quiz', description: 'Complete the JavaScript quiz', dueDate: '2023-06-20', status: 'In Progress' },
          { id: 4, title: 'Responsive Design Project', description: 'Create a responsive webpage', dueDate: '2023-06-25', status: 'Pending' },
        ],
        quizzes: [
          { id: 1, title: 'HTML Quiz', description: 'Test HTML knowledge', status: 'Not Started', score: 0 },
          { id: 2, title: 'CSS Quiz', description: 'Test CSS knowledge', status: 'In Progress', score: 50 },  
        ]
      },
      {
        id: 6,
        title: 'Cybersecurity',
        description: 'Protect systems and networks from threats.',
        progress: 10,
        image: 'https://tse2.mm.bing.net/th/id/OIP.Bn-7kdhyPbaipAyctrdJFwHaEK?r=0&rs=1&pid=ImgDetMain&o=7&rm=3',
        lessons: [
          { id: 1, title: 'Network Security', description: 'Introduction to network security', duration: '30:00', views: 50, completed: false },
          { id: 2, title: 'Application Security', description: 'Securing applications', duration: '25:00', views: 70, completed: false },
          { id: 3, title: 'Incident Response', description: 'Handling security incidents', duration: '20:00', views: 40, completed: false },
        ],
        materials: [
          { id: 1, title: 'HTML Guide', description: 'HTML reference', size: '1.2 MB', viewed: true },
          { id: 2, title: 'CSS Tricks', description: 'Advanced CSS techniques', size: '2.5 MB', viewed: false },
          { id: 3, title: 'JavaScript Basics', description: 'JavaScript reference', size: '1.8 MB', viewed: true },
          { id: 4, title: 'Responsive Design', description: 'Creating responsive layouts', size: '1.5 MB', viewed: false },
        ],
        assignments: [
          { id: 1, title: 'Build a Homepage', description: 'Create a homepage using HTML/CSS', dueDate: '2023-06-10', status: 'Pending' },
          { id: 2, title: 'Style a Form', description: 'Style a contact form using CSS', dueDate: '2023-06-15', status: 'Completed' },
          { id: 3, title: 'JavaScript Quiz', description: 'Complete the JavaScript quiz', dueDate:'2023-06-20', status:'In Progress' },
          { id: 4, title:'Responsive Design Project', description:'Create a responsive webpage', dueDate:'2023-06-25', status:'Pending' },
        ],
      },
      {
        id: 7,
        title: 'Blockchain Technology',
        description: 'Explore the world of blockchain and cryptocurrencies.',
        progress: 0,
        image: 'https://tse2.mm.bing.net/th/id/OIP.U30qUg3j1M8x0rWNBslmVQHaDt?r=0&rs=1&pid=ImgDetMain&o=7&rm=3',
        lessons: [
          { id: 1, title: 'Blockchain Basics', description: 'Introduction to blockchain technology', duration: '15:00', views: 20, completed: false },
          { id: 2, title: 'Smart Contracts', description: 'Understanding smart contracts', duration: '20:00', views: 15, completed: false },
          { id: 3, title: 'Cryptocurrency Fundamentals', description: 'Getting started with cryptocurrencies', duration: '25:00', views: 10, completed: false },
        ],
        materials: [
          { id: 1, title: 'HTML Guide', description: 'HTML reference', size: '1.2 MB', viewed: true },
          { id: 2, title:'CSS Tricks', description:'Advanced CSS techniques', size:'2.5 MB', viewed:false },
          { id: 3, title:'JavaScript Basics', description:'JavaScript reference', size:'1.8 MB', viewed:true },
          { id: 4, title:'Responsive Design', description:'Creating responsive layouts', size:'1.5 MB', viewed:false },
        ],
        assignments:[
          { id: 1, title:'Build a Homepage', description:'Create a homepage using HTML/CSS', dueDate:'2023-06-10', status:'Pending' },
          { id: 2, title:'Style a Form', description:'Style a contact form using CSS', dueDate:'2023-06-15', status:'Completed' },
          { id: 3, title:'JavaScript Quiz', description:'Complete the JavaScript quiz', dueDate:'2023-06-20', status:'In Progress' },
          { id: 4, title:'Responsive Design Project', description:'Create a responsive webpage', dueDate:'2023-06-25', status:'Pending' },
        ],
      }
    ],
  }),
  actions: {
    // Fetch course by ID
    getCourseById(courseId) {
      return this.enrolledCourses.find((course) => course.id === Number(courseId));
    },

    // Mark a lesson as complete or incomplete
    markLessonComplete(courseId, lessonId) {
      const course = this.enrolledCourses.find((c) => c.id === Number(courseId));
      if (course) {
        const lesson = course.lessons.find((l) => l.id === lessonId);
        if (lesson) {
          lesson.completed = !lesson.completed;
          this.updateProgress(course);
        }
      }
    },

    // Update course progress based on completed lessons
    updateProgress(course) {
      const totalLessons = course.lessons.length;
      const completedLessons = course.lessons.filter((l) => l.completed).length;
      course.progress = totalLessons ? Math.round((completedLessons / totalLessons) * 100) : 0;
    },

    // Optionally: Add methods to handle materials, assignments, and quizzes
    markMaterialViewed(courseId, materialId) {
      const course = this.enrolledCourses.find((c) => c.id === Number(courseId));
      if (course) {
        const material = course.materials.find((m) => m.id === materialId);
        if (material) {
          material.viewed = true;
        }
      }
    },

    submitAssignment(courseId, assignmentId) {
      const course = this.enrolledCourses.find((c) => c.id === Number(courseId));
      if (course) {
        const assignment = course.assignments.find((a) => a.id === assignmentId);
        if (assignment) {
          assignment.status = 'Submitted';
        }
      }
    },

    updateQuizStatus(courseId, quizId, status, score = 0) {
      const course = this.enrolledCourses.find((c) => c.id === Number(courseId));
      if (course) {
        const quiz = course.quizzes.find((q) => q.id === quizId);
        if (quiz) {
          quiz.status = status;
          quiz.score = score;
        }
      }
    },

    // bookmark a course
    toggleBookmark(type, courseId, itemId = null) {
      const course = this.enrolledCourses.find(c => c.id === Number(courseId));
      if (!course) return;

      if (type === 'course') {
        course.bookmarked = !course.bookmarked;
      } else if (type === 'lesson') {
        const lesson = course.lessons.find(l => l.id === itemId);
        if (lesson) lesson.bookmarked = !lesson.bookmarked;
      } else if (type === 'material') {
        const material = course.materials.find(m => m.id === itemId);
        if (material) material.bookmarked = !material.bookmarked;
      }
    },
  },
});