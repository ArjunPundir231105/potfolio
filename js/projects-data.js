/* ==========================================================================
   ARJUN PUNDIR - PORTFOLIO DATA STORE
   Structured information extracted from Resume & Projects
   ========================================================================== */

const PORTFOLIO_DATA = {
  personal: {
    name: "Arjun Pundir",
    role: "Full-Stack Developer & Software Engineer",
    institute: "Indian Institute of Information Technology, Ranchi",
    degree: "B.Tech in Computer Science and Engineering",
    gradYear: "2027",
    rollNo: "2023UG1055",
    cgpa: "7.65",
    email1: "arjun.2023ug1055@iiitranchi.ac.in",
    email2: "arjunpundir231105@gmail.com",
    phone: "+91-7827461611",
    github: "https://github.com/ArjunPundir231105/",
    linkedin: "https://www.linkedin.com/in/arjun-pundir-85b70128a/",
    location: "Ranchi / Remote, India",
    status: "Available for Software Engineering & Full-Stack Opportunities"
  },

  stats: [
    { number: 1000, suffix: "+", label: "Active Users Served", subtext: "In production social platform" },
    { number: 200, suffix: "+", label: "DSA Problems Solved", subtext: "LeetCode & competitive platforms" },
    { number: 200, prefix: "<", suffix: "ms", label: "Real-Time Latency", subtext: "Socket.IO & WebRTC calls" },
    { number: 99.9, suffix: "%", label: "Cloud Service Uptime", subtext: "AWS EC2 & Microservices" }
  ],

  projects: [
    {
      id: "kapsox",
      title: "KapsoX — AI-Powered WhatsApp Automation Platform",
      category: "ai-cloud",
      categoryLabel: "AI & Cloud Systems",
      date: "Jan 2026",
      banner: "assets/images/kapsox-banner.svg",
      tagline: "Microservices-based WhatsApp automation platform with AI assistants & shared inbox",
      description: "A production-grade, microservices-driven enterprise WhatsApp automation platform engineered with AI assistants, multi-agent shared inbox, and intelligent workflow automation.",
      highlights: [
        "Architected microservices backend with Node.js, Express, MongoDB, and RabbitMQ asynchronous message queues.",
        "Integrated official WhatsApp Cloud API and Socket.IO for sub-second real-time messaging and event webhooks.",
        "Implemented secure JWT Authentication, fine-grained Role-Based Access Control (RBAC), and AI-driven conversational bots via OpenAI API.",
        "Containerized with Docker and deployed on AWS for scalable production workload."
      ],
      techStack: ["React.js", "Node.js", "Express.js", "MongoDB", "RabbitMQ", "Socket.IO", "OpenAI API", "WhatsApp Cloud API", "AWS", "Docker"],
      githubUrl: "https://github.com/ArjunPundir231105/",
      liveUrl: "",
      featured: true
    },
    {
      id: "filmyfrolic",
      title: "FilmyFrolic — Full-Stack Social Network & WebRTC",
      category: "fullstack",
      categoryLabel: "Full-Stack Web",
      date: "May 2025",
      banner: "assets/images/filmyfrolic-banner.svg",
      tagline: "Full-stack social networking platform for 1,000+ users with real-time video/audio calling",
      description: "Comprehensive social media platform featuring dynamic feeds, real-time messaging, WebRTC video calling, media sharing, and follower graph management.",
      highlights: [
        "Built and deployed full-stack platform serving 1,000+ active users using React.js, Node.js, Express.js, and MongoDB.",
        "Engineered 20+ optimized RESTful APIs with JWT authentication, RBAC, and email verification, slashing API latency by 45%.",
        "Implemented real-time messaging, post interactions, and WebRTC video/audio calling with sub-200ms latency, boosting user engagement by 40%.",
        "Designed Instagram-like interactions: posts, comments, likes, follower graphs, and user blocking."
      ],
      techStack: ["React.js", "Node.js", "Express.js", "MongoDB", "Socket.IO", "WebRTC", "JWT", "REST APIs"],
      githubUrl: "https://github.com/ArjunPundir231105/",
      liveUrl: "https://filmyfrolic.com/",
      featured: true
    },
    {
      id: "vayumandal",
      title: "VayuMandal — Distributed Flight Booking System",
      category: "ai-cloud",
      categoryLabel: "Microservices & Cloud",
      date: "Aug 2026",
      banner: "assets/images/vayumandal-banner.svg",
      tagline: "High-concurrency microservices flight booking engine powered by Gemini AI",
      description: "A distributed, highly available flight booking system built with 5+ decoupled microservices handling flight search, booking, payment, and AI-driven recommendations.",
      highlights: [
        "Engineered 5+ independent microservices (Auth, Flight Search, Reservation, Notifications, Pricing) using Node.js and Express.js.",
        "Integrated RabbitMQ message broker for asynchronous booking transactions, reducing booking latency by 40%.",
        "Leveraged Google Gemini API for intelligent natural language travel recommendations and intelligent flight matching.",
        "Deployed on AWS with auto-scaling groups and elastic load balancers, maintaining 99.9% availability during load tests."
      ],
      techStack: ["React.js", "Node.js", "Express.js", "MongoDB", "MySQL", "Gemini API", "RabbitMQ", "AWS EC2", "Load Balancer"],
      githubUrl: "https://github.com/ArjunPundir231105/",
      liveUrl: "",
      featured: true
    },
    {
      id: "food-app",
      title: "Android Food Delivery App",
      category: "mobile",
      categoryLabel: "Mobile & Android",
      date: "Jan 2025",
      banner: "assets/images/food-app-banner.svg",
      tagline: "Modern Android food ordering app with Jetpack Compose & offline Room caching",
      description: "A native Android food ordering application adhering to MVVM clean architecture, with declarative Jetpack Compose UI and local Room persistence.",
      highlights: [
        "Crafted declarative, responsive UI components with Jetpack Compose following modern Material 3 design.",
        "Implemented MVVM Architecture and Room Database for reliable offline cart and order state synchronization.",
        "Optimized Kotlin Coroutines and Flow for smooth state handling and zero-jank screen transitions."
      ],
      techStack: ["Kotlin", "Jetpack Compose", "Room Database", "Retrofit", "MVVM", "Android Studio", "Figma"],
      githubUrl: "https://github.com/ArjunPundir231105/FoodOrderApp/tree/master",
      liveUrl: "",
      featured: false
    },
    {
      id: "quiz-app",
      title: "Offline Quiz App with Post-Quiz Analytics",
      category: "mobile",
      categoryLabel: "Mobile & Android",
      date: "Jan 2025",
      banner: "assets/images/quiz-app-banner.svg",
      tagline: "Offline quiz application with real-time topic-wise performance breakdown",
      description: "Native Android application providing interactive quizzes, timed assessments, and deep post-quiz analytics graphs.",
      highlights: [
        "Engineered offline quiz engine with Room Database for dynamic question banks and historical analytics.",
        "Designed real-time accuracy scoring, topic-wise strengths/weaknesses graphs, and time-per-question metrics.",
        "Built responsive Jetpack Compose layouts with reactive state management."
      ],
      techStack: ["Kotlin", "Jetpack Compose", "Room Database", "MVVM", "Android Studio"],
      githubUrl: "https://github.com/ArjunPundir231105/",
      liveUrl: "",
      featured: false
    }
  ],

  experience: [
    {
      company: "KrishLabs",
      role: "Junior Full-Stack Developer",
      type: "Remote Internship",
      period: "March 2026 — June 2026",
      location: "Remote",
      bullets: [
        "Built and deployed a full-stack social networking platform for 1,000+ users using React, Node.js, Express.js, MongoDB, Socket.IO, and WebRTC.",
        "Implemented JWT Authentication, RBAC, email verification, password reset, and session management, reducing unauthorized access by 90%.",
        "Developed real-time messaging, media sharing, and video/audio calling with Socket.IO and WebRTC, achieving sub-200 ms latency.",
        "Built Instagram-like features including posts, comments, likes, follow/unfollow, profiles, and block/unblock functionality, improving engagement by 40%."
      ],
      skills: ["React.js", "Node.js", "Express.js", "MongoDB", "Socket.IO", "WebRTC", "JWT", "REST APIs"]
    }
  ],

  skills: {
    languages: [
      { name: "Java", icon: "fab fa-java" },
      { name: "Kotlin", icon: "fab fa-android" },
      { name: "C++", icon: "fas fa-code" },
      { name: "JavaScript (ES6+)", icon: "fab fa-js" },
      { name: "TypeScript", icon: "fab fa-js-square" },
      { name: "SQL", icon: "fas fa-database" }
    ],
    frameworks: [
      { name: "React.js", icon: "fab fa-react" },
      { name: "React Native", icon: "fab fa-react" },
      { name: "Node.js", icon: "fab fa-node-js" },
      { name: "Express.js", icon: "fas fa-server" },
      { name: "Jetpack Compose", icon: "fab fa-android" },
      { name: "Socket.IO", icon: "fas fa-bolt" },
      { name: "WebRTC", icon: "fas fa-video" },
      { name: "RESTful APIs", icon: "fas fa-network-wired" },
      { name: "JWT Auth", icon: "fas fa-key" }
    ],
    cloud_databases: [
      { name: "MongoDB", icon: "fas fa-leaf" },
      { name: "MySQL", icon: "fas fa-database" },
      { name: "PostgreSQL", icon: "fas fa-database" },
      { name: "Firebase", icon: "fas fa-fire" },
      { name: "AWS EC2 & LB", icon: "fab fa-aws" },
      { name: "Docker", icon: "fab fa-docker" },
      { name: "RabbitMQ", icon: "fas fa-envelope-open-text" }
    ],
    developer_tools: [
      { name: "Git & GitHub", icon: "fab fa-github" },
      { name: "VS Code", icon: "fas fa-code" },
      { name: "Android Studio", icon: "fab fa-android" },
      { name: "Postman", icon: "fas fa-paper-plane" },
      { name: "Figma", icon: "fab fa-figma" },
      { name: "Room DB", icon: "fas fa-database" },
      { name: "Retrofit", icon: "fas fa-cloud-download-alt" }
    ],
    ai_tools: [
      { name: "OpenAI API", icon: "fas fa-robot" },
      { name: "Gemini API", icon: "fas fa-brain" },
      { name: "GitHub Copilot", icon: "fas fa-laptop-code" },
      { name: "ChatGPT", icon: "fas fa-comments" }
    ],
    coursework: [
      "Data Structures & Algorithms (DSA)",
      "Object-Oriented Programming (OOP)",
      "Database Management Systems (DBMS)",
      "Operating Systems (OS)",
      "Computer Networks (CN)",
      "Distributed Systems Architecture"
    ]
  },

  achievements: [
    {
      platform: "LeetCode",
      title: "Problem Solver",
      stat: "200+ Solved",
      desc: "Solved 200+ Data Structures & Algorithms challenges spanning Dynamic Programming, Trees, Graphs, and Hash Maps.",
      iconClass: "ach-leetcode",
      icon: "fas fa-code"
    },
    {
      platform: "Codeforces",
      title: "Contest Rating",
      stat: "1100+ Rating",
      desc: "Consistently participated in Div 2 / Div 3 contests with solid algorithmic speed and accuracy.",
      iconClass: "ach-codeforces",
      icon: "fas fa-chart-line"
    },
    {
      platform: "CodeChef",
      title: "2-Star Coder",
      stat: "2★ Rating",
      desc: "Demonstrated strong core problem-solving prowess and algorithmic reasoning in global rated challenges.",
      iconClass: "ach-codechef",
      icon: "fas fa-star"
    }
  ]
};
