// ─── Portfolio Data ────────────────────────────────────────────────────────────
// Edit this file to update all portfolio content without touching components.

export const personalInfo = {
  name: 'Ganesh S',
  initials: 'GS',
  title: 'Full-Stack Developer & Engineering Student',
  tagline: 'I build modern, responsive, and user-focused web and mobile applications using technologies like React, Node.js, Firebase, and Flutter.',
  email: 's.selvaganesh2005@gmail.com',
  phone: '+91 7598977595',
  linkedin: 'https://www.linkedin.com/in/ganesh-s-554392337/',
  github: 'https://github.com/Ganesh-05-s',
  resumeUrl: '/Ganesh_S_Resume.pdf', // place your resume PDF in /frontend/public/
};

// ─── About ────────────────────────────────────────────────────────────────────
export const aboutInfo = {
  description: [
    "I'm Ganesh S, a final year Computer Science Engineering student at A.V.C College of Engineering and a passionate Full-Stack Developer. I build clean, scalable web and mobile applications using React, Node.js, Flutter, and Firebase.",
    "I've participated in hackathons, completed internships at IBM and CodeAlpha, and constantly explore new technologies. Whether it's a web app, mobile app, or AI-based project — I bring the same dedication and attention to detail to everything I build.",
  ],
  details: [
    { label: 'Name', value: 'Ganesh S' },
    { label: 'Role', value: 'Full-Stack Developer' },
    { label: 'Education', value: 'B.E. CSE — A.V.C College of Engineering' },
    { label: 'Focus', value: 'Web & Mobile App Development' },
  ],
  interests: [
    'Full-Stack Development', 'React Development', 'Node.js Backend',
    'Flutter App Development', 'Firebase', 'Hackathons',
    'AI-based Projects', 'Real-world Applications',
  ],
};

// ─── Skills ───────────────────────────────────────────────────────────────────
export const skillCategories = [
  {
    category: 'Frontend',
    icon: 'Monitor',
    skills: ['HTML', 'CSS', 'JavaScript', 'React.js'],
  },
  {
    category: 'Backend',
    icon: 'Server',
    skills: ['Node.js', 'REST APIs'],
  },
  {
    category: 'Programming Languages',
    icon: 'Code2',
    skills: ['Java', 'C'],
  },
  {
    category: 'Mobile Development',
    icon: 'Smartphone',
    skills: ['Flutter', 'Dart'],
  },
  {
    category: 'Database & Cloud',
    icon: 'Database',
    skills: ['Firebase', 'Firestore'],
  },
  {
    category: 'Tools & Platforms',
    icon: 'Wrench',
    skills: ['Git', 'GitHub', 'VS Code', 'Vercel', 'Render', 'Figma', 'Canva'],
  },
];

// ─── Projects ─────────────────────────────────────────────────────────────────
export const projects = [
  {
    id: 1,
    name: 'SmartSpend',
    tagline: 'Personal Finance Manager for College Students',
    description: 'A comprehensive personal finance management application designed specifically for college students to track expenses, set savings goals, and manage budgets intelligently.',
    longDescription: 'SmartSpend is a full-stack personal finance manager that helps college students take control of their finances. The platform features a smart budget alert system that notifies users before they overspend, an analytics dashboard with visual spending breakdowns, and a monthly leaderboard with rewards to gamify saving. Parents can monitor their child\'s spending through a dedicated portal, making it a complete financial ecosystem.',
    features: [
      'Expense tracking with categories',
      'Smart budget alerts & notifications',
      'Savings goals with progress tracking',
      'Analytics dashboard with charts',
      'Monthly leaderboard & rewards',
      'Parent monitoring portal',
    ],
    tech: ['React.js', 'Node.js', 'Firebase', 'Firestore'],
    github: 'https://github.com/Ganesh-05-s/Smart_expense_app',
    live: 'https://smart-expense-app-8oks.vercel.app/',
    color: '#2563EB',
  },
  {
    id: 2,
    name: 'PackLite',
    tagline: 'AI-Powered Trip Planning & Smart Packing App',
    description: 'An intelligent trip planning mobile application that uses AI to generate personalized packing lists and helps groups collaborate on travel plans seamlessly.',
    longDescription: 'PackLite is a Flutter-based mobile app that revolutionizes the way people plan trips. Powered by AI, it generates smart, contextual packing suggestions based on destination, weather, and trip duration. The app supports group trip management with real-time collaboration, group chat, and multiple packing container organization, making it the ultimate travel companion.',
    features: [
      'Create and manage trips',
      'AI-powered packing suggestions',
      'Group trip management',
      'Real-time group chat',
      'Multiple packing containers',
      'Trip member collaboration',
    ],
    tech: ['Flutter', 'Dart', 'Firebase', 'AI Integration'],
    github: 'https://github.com/Ganesh-05-s/packlite',
    live: '#',
    color: '#4F46E5',
  },
  {
    id: 3,
    name: 'Resume Analyzer',
    tagline: 'ATS Resume Analyzer & Resume Builder',
    description: 'A professional tool that analyzes resumes against ATS (Applicant Tracking System) criteria, provides improvement scores, and includes a built-in resume builder with templates.',
    longDescription: 'The Resume Analyzer is a web application that helps job seekers optimize their resumes for Applicant Tracking Systems. Users can upload their resume to receive a detailed ATS compatibility score with actionable suggestions. The built-in resume builder offers professional templates, multi-language support, and subscription plans for premium features.',
    features: [
      'Resume upload & parsing',
      'ATS score analysis with suggestions',
      'Professional resume templates',
      'Drag-and-drop resume builder',
      'Multi-language support',
      'Subscription plans',
    ],
    tech: ['React.js', 'Tailwind CSS', 'Node.js'],
    github: 'https://github.com/Ganesh-05-s/resume_analyzer',
    live: 'https://ganeshresumeapp.netlify.app/',
    color: '#059669',
  },
  {
    id: 4,
    name: 'FlashMaster',
    tagline: 'Interactive Flashcard Quiz Application',
    description: 'A clean and engaging flashcard quiz application that makes learning interactive and trackable, perfect for students and self-learners.',
    longDescription: 'QuizDeck is a minimalist yet powerful flashcard quiz application designed to make studying more effective and enjoyable. Users can create custom flashcard decks, take timed quizzes, and track their learning progress over time. The intuitive flip-card animation and progress indicators keep users motivated throughout their learning journey.',
    features: [
      'Create custom flashcard decks',
      'Interactive flip-card animations',
      'Timed quiz mode',
      'Learning progress tracking',
      'Category organization',
      'Simple, user-friendly interface',
    ],
    tech: ['React.js', 'JavaScript', 'CSS'],
    github: 'https://github.com/Ganesh-05-s/CodeAlpha_flashcard_quiz_app',
    live: '#',
    color: '#DC2626',
  },
];

// ─── Experience / Hackathons ───────────────────────────────────────────────────
export const experiences = [
  {
    id: 1,
    type: 'Hackathon',
    title: '24-Hour Hackathon',
    organization: 'St. Joseph College of Engineering',
    period: 'march 2026',
    description: 'Participated in an intensive 24-hour hackathon and collaborated with a team to develop an innovative technology solution under a tight deadline. Gained hands-on experience in rapid prototyping and teamwork.',
    tags: ['Teamwork', 'Rapid Prototyping', 'Problem Solving'],
    icon: 'Trophy',
  },

  {
    id: 3,
    type: 'Competition',
    title: 'Samsung Solve for Tomorrow',
    organization: 'Samsung India',
    period: 'july 2026',
    description: 'Participated as part of Team QodeXpertz in Samsung\'s Solve for Tomorrow program, a national-level initiative encouraging students to apply technology to solve real-world social and environmental challenges.',
    tags: ['Team QodeXpertz', 'Social Impact', 'Innovation', 'Samsung'],
    icon: 'Zap',
  },
  {
    id: 4,
    type: 'Experience',
    title: 'IBM Virtual Internship',
    organization: 'IBM',
    period: 'march 2026',
    description: 'Participated in the IBM Virtual Internship program, gaining hands-on experience in modern enterprise technologies and professional software development practices.',
    tags: ['Virtual Internship', 'IBM', 'Software Development'],
    icon: 'Code2',
  },
];

// ─── Certificates ─────────────────────────────────────────────────────────────
export const certificates = [
  {
    id: 1,
    title: 'Web Development Workshop',
    organization: 'Technical Department',
    category: 'Workshops',
    date: '2026',
    description: 'Completed a hands-on workshop covering modern web development practices.',
    credentialUrl: '/frontend_development.pdf',
  },
  {
    id: 2,
    title: 'IBM Virtual Internship for Data Analytics',
    organization: 'IBM',
    category: 'Technical Courses',
    date: 'march 2026',
    description: 'Completed the IBM Virtual Internship focusing on Data Analytics and enterprise technologies.',
    credentialUrl: '/ibm_certificate.pdf',
  },
  {
    id: 3,
    title: '24-Hour Hackathon Participation',
    organization: 'St. Joseph College of Engineering',
    category: 'Hackathons',
    date: 'march 2026',
    description: 'Certificate of participation in the 24-hour hackathon event.',
    credentialUrl: '/hackathon_certificate.pdf',
  },
  {
    id: 4,
    title: 'CodeEmy Technologies Data Analytics Workshop',
    organization: 'CodeEmy Technologies',
    category: 'Workshops',
    date: 'july 2026',
    description: 'Participated in a comprehensive Data Analytics workshop by CodeEmy Technologies.',
    credentialUrl: '/CodeEmy Technologies.pdf',
  },

  {
    id: 6,
    title: 'Samsung Solve for Tomorrow',
    organization: 'Samsung India',
    category: 'Hackathons',
    date: 'july 2026',
    description: 'Participation certificate from Samsung Solve for Tomorrow program.',
    credentialUrl: '/Certificate-of-samsung.jpg.jpeg',
  },

  {
    id: 7,
    title: 'CodeAlpha App Development Internship',
    organization: 'CodeAlpha',
    category: 'Internships',
    date: '2025',
    description: 'Completed an app development internship at CodeAlpha, building mobile applications and gaining industry experience.',
    credentialUrl: '/Certificate_Ganesh.s.pdf',
  },
];

export const certificateCategories = ['All', 'Workshops', 'Hackathons', 'Technical Courses', 'Internships'];
