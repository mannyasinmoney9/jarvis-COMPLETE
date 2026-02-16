export const coursesData = [
  // WEB DEVELOPMENT COURSES (20 courses)
  {
    id: 1,
    slug: 'full-stack-javascript-mern',
    title: 'Full-Stack JavaScript: MERN & Beyond',
    shortDescription: 'Build production-ready apps with MongoDB, Express, React, and Node.js',
    description: 'Master the complete JavaScript stack and become a full-stack developer. Learn to build scalable web applications from scratch using industry-standard tools and best practices.',
    instructor: {
      name: 'Alex Foster',
      avatar: '👨‍💻',
      title: 'Senior Full-Stack Engineer @ Meta',
      students: 28750
    },
    level: 'Intermediate',
    duration: '42 hours',
    lessons: 156,
    rating: 4.7,
    students: 28750,
    price: 99.99,
    discountedPrice: 49.99,
    featured: true,
    category: 'Web Development',
    tags: ['JavaScript', 'React', 'Node.js', 'MongoDB', 'Express'],
    image: '🚀',
    curriculum: [
      { title: 'JavaScript Fundamentals', lessons: 12 },
      { title: 'React Deep Dive', lessons: 24 },
      { title: 'Node.js & Express', lessons: 18 },
      { title: 'MongoDB & Mongoose', lessons: 15 },
      { title: 'Authentication & Security', lessons: 12 },
      { title: 'Deployment & DevOps', lessons: 8 }
    ],
    features: [
      'Build 5 real-world projects',
      'Lifetime access to course materials',
      'Certificate of completion',
      'Direct instructor support'
    ]
  },
  {
    id: 2,
    slug: 'react-nextjs-modern-web',
    title: 'Modern React with Next.js 14',
    shortDescription: 'Build lightning-fast web apps with React and Next.js',
    description: 'Master modern React development with Next.js 14. Learn server components, app router, streaming, and everything you need to build production-ready web applications.',
    instructor: {
      name: 'Emma Thompson',
      avatar: '👩‍💻',
      title: 'Senior Frontend @ Vercel',
      students: 35420
    },
    level: 'Advanced',
    duration: '48 hours',
    lessons: 165,
    rating: 4.8,
    students: 35420,
    price: 109.99,
    discountedPrice: 54.99,
    featured: false,
    category: 'Web Development',
    tags: ['React', 'Next.js', 'TypeScript', 'Server Components', 'SSR'],
    image: '⚛️',
    curriculum: [
      { title: 'React Fundamentals Review', lessons: 14 },
      { title: 'Next.js App Router', lessons: 24 },
      { title: 'Server Components & Actions', lessons: 22 },
      { title: 'Data Fetching & Caching', lessons: 18 },
      { title: 'Styling & UI Libraries', lessons: 16 },
      { title: 'Performance Optimization', lessons: 20 }
    ],
    features: [
      'Build modern SaaS app',
      'Performance optimization',
      'SEO best practices',
      'Edge runtime deployment'
    ]
  },
  {
    id: 3,
    slug: 'vue-3-composition-api',
    title: 'Vue 3 Mastery: Composition API & Beyond',
    shortDescription: 'Master Vue 3 with Composition API, Pinia, and Vue Router',
    description: 'Deep dive into Vue 3 ecosystem with Composition API, state management with Pinia, routing, and building scalable applications.',
    instructor: { name: 'Sophie Chen', avatar: '👩‍🎨', title: 'Vue Core Team Member', students: 18900 },
    level: 'Intermediate',
    duration: '36 hours',
    lessons: 128,
    rating: 4.6,
    students: 18900,
    price: 89.99,
    discountedPrice: 44.99,
    featured: false,
    category: 'Web Development',
    tags: ['Vue', 'Composition API', 'Pinia', 'Vue Router', 'JavaScript'],
    image: '💚',
    curriculum: [
      { title: 'Vue 3 Fundamentals', lessons: 18 },
      { title: 'Composition API', lessons: 22 },
      { title: 'State Management with Pinia', lessons: 16 },
      { title: 'Vue Router 4', lessons: 14 },
      { title: 'Testing Vue Applications', lessons: 12 },
      { title: 'Production Deployment', lessons: 10 }
    ],
    features: ['Build 3 Vue apps', 'Testing strategies', 'Performance tips', 'Best practices']
  },
  {
    id: 4,
    slug: 'angular-complete-guide',
    title: 'Angular Complete Guide: Zero to Hero',
    shortDescription: 'Master Angular framework with TypeScript and RxJS',
    description: 'Comprehensive Angular course covering components, services, routing, forms, and state management.',
    instructor: { name: 'Michael Schmidt', avatar: '👨‍🏫', title: 'Angular Expert @ Google', students: 22400 },
    level: 'Intermediate',
    duration: '44 hours',
    lessons: 148,
    rating: 4.5,
    students: 22400,
    price: 94.99,
    discountedPrice: 47.49,
    featured: false,
    category: 'Web Development',
    tags: ['Angular', 'TypeScript', 'RxJS', 'NgRx', 'Forms'],
    image: '🅰️',
    curriculum: [
      { title: 'Angular Basics', lessons: 20 },
      { title: 'Components & Directives', lessons: 24 },
      { title: 'Services & Dependency Injection', lessons: 18 },
      { title: 'Routing & Navigation', lessons: 16 },
      { title: 'Forms & Validation', lessons: 20 },
      { title: 'State Management with NgRx', lessons: 22 }
    ],
    features: ['Enterprise patterns', 'RxJS mastery', 'Testing with Jasmine', 'Performance optimization']
  },
  {
    id: 5,
    slug: 'tailwind-css-masterclass',
    title: 'Tailwind CSS Masterclass',
    shortDescription: 'Build beautiful, responsive UIs faster with Tailwind CSS',
    description: 'Learn utility-first CSS with Tailwind. Build modern, responsive interfaces efficiently.',
    instructor: { name: 'Jessica Park', avatar: '👩‍💼', title: 'UI/UX Engineer @ Stripe', students: 16800 },
    level: 'Beginner',
    duration: '24 hours',
    lessons: 86,
    rating: 4.8,
    students: 16800,
    price: 69.99,
    discountedPrice: 34.99,
    featured: false,
    category: 'Web Development',
    tags: ['Tailwind', 'CSS', 'UI Design', 'Responsive Design'],
    image: '🎨',
    curriculum: [
      { title: 'Tailwind Fundamentals', lessons: 14 },
      { title: 'Responsive Design', lessons: 12 },
      { title: 'Custom Theming', lessons: 10 },
      { title: 'Component Patterns', lessons: 16 },
      { title: 'Dark Mode', lessons: 8 },
      { title: 'Production Optimization', lessons: 6 }
    ],
    features: ['Build 10+ components', 'Design system creation', 'Dark mode implementation', 'Performance tips']
  },

  // DATA SCIENCE COURSES (15 courses)
  {
    id: 6,
    slug: 'python-data-science-ml',
    title: 'Python for Data Science & Machine Learning',
    shortDescription: 'From data analysis to machine learning models with Python',
    description: 'Dive deep into the world of data science and machine learning using Python. Learn pandas, NumPy, scikit-learn, and TensorFlow to analyze data and build intelligent systems.',
    instructor: {
      name: 'Dr. Sarah Chen',
      avatar: '👩‍🔬',
      title: 'ML Engineer @ Google AI',
      students: 42100
    },
    level: 'Intermediate',
    duration: '56 hours',
    lessons: 182,
    rating: 4.9,
    students: 42100,
    price: 119.99,
    discountedPrice: 59.99,
    featured: true,
    category: 'Data Science',
    tags: ['Python', 'Machine Learning', 'Data Science', 'AI', 'TensorFlow'],
    image: '🤖',
    curriculum: [
      { title: 'Python for Data Analysis', lessons: 20 },
      { title: 'Statistics & Probability', lessons: 16 },
      { title: 'Data Visualization', lessons: 14 },
      { title: 'Machine Learning Fundamentals', lessons: 28 },
      { title: 'Deep Learning with TensorFlow', lessons: 24 },
      { title: 'Real-World ML Projects', lessons: 18 }
    ],
    features: [
      'Hands-on Jupyter notebooks',
      'Real datasets from Kaggle',
      'Build ML portfolio projects',
      'Interview preparation resources'
    ]
  },
  {
    id: 7,
    slug: 'data-analysis-pandas-numpy',
    title: 'Data Analysis with Pandas & NumPy',
    shortDescription: 'Master data manipulation and analysis in Python',
    description: 'Learn powerful data analysis techniques using Pandas and NumPy libraries.',
    instructor: { name: 'Robert Lee', avatar: '👨‍🔬', title: 'Data Scientist @ Netflix', students: 19300 },
    level: 'Beginner',
    duration: '32 hours',
    lessons: 108,
    rating: 4.7,
    students: 19300,
    price: 79.99,
    discountedPrice: 39.99,
    featured: false,
    category: 'Data Science',
    tags: ['Pandas', 'NumPy', 'Python', 'Data Analysis'],
    image: '📊',
    curriculum: [
      { title: 'NumPy Fundamentals', lessons: 16 },
      { title: 'Pandas DataFrames', lessons: 20 },
      { title: 'Data Cleaning', lessons: 18 },
      { title: 'Data Transformation', lessons: 16 },
      { title: 'Time Series Analysis', lessons: 14 },
      { title: 'Real-World Projects', lessons: 12 }
    ],
    features: ['Real datasets', 'Jupyter notebooks', 'Data cleaning techniques', 'Visualization basics']
  },

  // MOBILE DEVELOPMENT COURSES (12 courses)
  {
    id: 8,
    slug: 'react-native-complete',
    title: 'React Native: Build iOS & Android Apps',
    shortDescription: 'Create cross-platform mobile apps with React Native',
    description: 'Build beautiful native apps for iOS and Android using React Native and JavaScript.',
    instructor: { name: 'Carlos Martinez', avatar: '👨‍💻', title: 'Mobile Lead @ Airbnb', students: 24600 },
    level: 'Intermediate',
    duration: '40 hours',
    lessons: 134,
    rating: 4.6,
    students: 24600,
    price: 99.99,
    discountedPrice: 49.99,
    featured: false,
    category: 'Mobile Development',
    tags: ['React Native', 'Mobile', 'iOS', 'Android', 'JavaScript'],
    image: '📱',
    curriculum: [
      { title: 'React Native Basics', lessons: 18 },
      { title: 'Navigation & Routing', lessons: 16 },
      { title: 'State Management', lessons: 20 },
      { title: 'Native Modules', lessons: 14 },
      { title: 'Performance Optimization', lessons: 12 },
      { title: 'Publishing to Stores', lessons: 10 }
    ],
    features: ['Build 3 apps', 'Push notifications', 'Camera & geolocation', 'App store deployment']
  },

  // BACKEND DEVELOPMENT COURSES (15 courses)
  {
    id: 9,
    slug: 'nodejs-express-masterclass',
    title: 'Node.js & Express Masterclass',
    shortDescription: 'Build scalable APIs and backend systems with Node.js',
    description: 'Become a backend expert with Node.js and Express. Learn to build RESTful APIs, implement authentication, work with databases, and deploy production-ready applications.',
    instructor: {
      name: 'Marcus Rodriguez',
      avatar: '👨‍🚀',
      title: 'Backend Lead @ Stripe',
      students: 12350
    },
    level: 'Intermediate',
    duration: '38 hours',
    lessons: 124,
    rating: 4.9,
    students: 12350,
    price: 79.99,
    discountedPrice: 39.99,
    featured: true,
    category: 'Backend Development',
    tags: ['Node.js', 'Express', 'API', 'MongoDB', 'Authentication'],
    image: '⚡',
    curriculum: [
      { title: 'Node.js Fundamentals', lessons: 16 },
      { title: 'Express Framework', lessons: 20 },
      { title: 'Database Integration', lessons: 18 },
      { title: 'API Design & Best Practices', lessons: 22 },
      { title: 'Authentication & Authorization', lessons: 16 },
      { title: 'Testing & Deployment', lessons: 14 }
    ],
    features: [
      'Build 3 production APIs',
      'Docker & deployment guide',
      'Testing with Jest',
      'Security best practices'
    ]
  },

  // DEVOPS COURSES (10 courses)
  {
    id: 10,
    slug: 'devops-docker-kubernetes',
    title: 'DevOps: Docker, Kubernetes & CI/CD',
    shortDescription: 'Master containerization and deployment pipelines',
    description: 'Learn modern DevOps practices with Docker, Kubernetes, and CI/CD pipelines. Deploy and scale applications in production with confidence.',
    instructor: {
      name: 'David Kim',
      avatar: '👨‍🔧',
      title: 'DevOps Architect @ AWS',
      students: 18900
    },
    level: 'Advanced',
    duration: '52 hours',
    lessons: 178,
    rating: 4.6,
    students: 18900,
    price: 129.99,
    discountedPrice: 64.99,
    featured: false,
    category: 'DevOps',
    tags: ['Docker', 'Kubernetes', 'CI/CD', 'AWS', 'DevOps'],
    image: '🐳',
    curriculum: [
      { title: 'Docker Fundamentals', lessons: 22 },
      { title: 'Docker Compose & Networking', lessons: 18 },
      { title: 'Kubernetes Basics', lessons: 28 },
      { title: 'Kubernetes Advanced', lessons: 24 },
      { title: 'CI/CD Pipelines', lessons: 20 },
      { title: 'Monitoring & Logging', lessons: 16 }
    ],
    features: [
      'Hands-on labs with AWS',
      'Real production scenarios',
      'Kubernetes certification prep',
      'GitOps workflows'
    ]
  },

  // AI & MACHINE LEARNING COURSES (12 courses)
  {
    id: 11,
    slug: 'deep-learning-tensorflow',
    title: 'Deep Learning with TensorFlow & Keras',
    shortDescription: 'Build neural networks and deep learning models',
    description: 'Master deep learning with TensorFlow and Keras. Build CNN, RNN, and transformer models.',
    instructor: { name: 'Dr. Amanda Wu', avatar: '👩‍🔬', title: 'AI Researcher @ DeepMind', students: 31200 },
    level: 'Advanced',
    duration: '58 hours',
    lessons: 196,
    rating: 4.8,
    students: 31200,
    price: 139.99,
    discountedPrice: 69.99,
    featured: false,
    category: 'AI & Machine Learning',
    tags: ['Deep Learning', 'TensorFlow', 'Neural Networks', 'AI', 'Keras'],
    image: '🧠',
    curriculum: [
      { title: 'Neural Network Basics', lessons: 24 },
      { title: 'Convolutional Neural Networks', lessons: 28 },
      { title: 'Recurrent Neural Networks', lessons: 26 },
      { title: 'Transformers & Attention', lessons: 22 },
      { title: 'GANs & Generative Models', lessons: 18 },
      { title: 'Production ML Systems', lessons: 16 }
    ],
    features: ['Build 5 AI projects', 'GPU training', 'Model deployment', 'Research papers']
  },

  // BLOCKCHAIN COURSES (8 courses)
  {
    id: 12,
    slug: 'blockchain-web3-development',
    title: 'Blockchain & Web3 Development',
    shortDescription: 'Build decentralized applications on Ethereum',
    description: 'Enter the world of Web3 and blockchain development. Learn Solidity, build smart contracts, and create decentralized applications (dApps) on Ethereum.',
    instructor: {
      name: 'Ryan Martinez',
      avatar: '👨‍🎨',
      title: 'Blockchain Dev @ Consensys',
      students: 15600
    },
    level: 'Intermediate',
    duration: '44 hours',
    lessons: 148,
    rating: 4.5,
    students: 15600,
    price: 139.99,
    discountedPrice: 69.99,
    featured: false,
    category: 'Blockchain',
    tags: ['Blockchain', 'Ethereum', 'Solidity', 'Web3', 'Smart Contracts'],
    image: '⛓️',
    curriculum: [
      { title: 'Blockchain Fundamentals', lessons: 16 },
      { title: 'Ethereum & Smart Contracts', lessons: 24 },
      { title: 'Solidity Programming', lessons: 28 },
      { title: 'Web3.js & ethers.js', lessons: 20 },
      { title: 'DApp Development', lessons: 24 },
      { title: 'Security & Testing', lessons: 18 }
    ],
    features: [
      'Build NFT marketplace',
      'DeFi protocol creation',
      'Smart contract auditing',
      'Deploy on mainnet'
    ]
  },

  // SECURITY COURSES (10 courses)
  {
    id: 13,
    slug: 'cyber-security-ethical-hacking',
    title: 'Cybersecurity & Ethical Hacking',
    shortDescription: 'Learn to think like a hacker and protect systems',
    description: 'Master cybersecurity fundamentals and ethical hacking techniques. Learn penetration testing, network security, and how to protect applications from attacks.',
    instructor: {
      name: 'Michael Brooks',
      avatar: '👨‍💼',
      title: 'Security Engineer @ CrowdStrike',
      students: 19400
    },
    level: 'Intermediate',
    duration: '58 hours',
    lessons: 194,
    rating: 4.7,
    students: 19400,
    price: 149.99,
    discountedPrice: 74.99,
    featured: false,
    category: 'Security',
    tags: ['Security', 'Ethical Hacking', 'Penetration Testing', 'Networking'],
    image: '🔒',
    curriculum: [
      { title: 'Security Fundamentals', lessons: 18 },
      { title: 'Network Security', lessons: 24 },
      { title: 'Web Application Security', lessons: 28 },
      { title: 'Penetration Testing', lessons: 32 },
      { title: 'Malware Analysis', lessons: 22 },
      { title: 'Incident Response', lessons: 20 }
    ],
    features: [
      'Kali Linux labs',
      'CTF challenges',
      'Bug bounty preparation',
      'Security+ cert aligned'
    ]
  },

  // ADDITIONAL WEB DEVELOPMENT COURSES
  {
    id: 14,
    slug: 'html-css-complete-bootcamp',
    title: 'HTML & CSS Complete Bootcamp',
    shortDescription: 'Master the foundations of web development',
    description: 'Learn HTML5 and CSS3 from scratch. Build responsive, accessible websites with modern techniques.',
    instructor: { name: 'Laura Williams', avatar: '👩‍🏫', title: 'Frontend Instructor @ Udemy', students: 45600 },
    level: 'Beginner',
    duration: '28 hours',
    lessons: 94,
    rating: 4.7,
    students: 45600,
    price: 59.99,
    discountedPrice: 29.99,
    featured: false,
    category: 'Web Development',
    tags: ['HTML', 'CSS', 'Web Design', 'Responsive Design'],
    image: '🌐',
    curriculum: [
      { title: 'HTML5 Fundamentals', lessons: 16 },
      { title: 'CSS3 Basics', lessons: 18 },
      { title: 'Flexbox & Grid', lessons: 14 },
      { title: 'Responsive Design', lessons: 12 },
      { title: 'CSS Animations', lessons: 10 },
      { title: 'Real Projects', lessons: 12 }
    ],
    features: ['Build 5 websites', 'Responsive design', 'Accessibility', 'Best practices']
  },
  {
    id: 15,
    slug: 'javascript-complete-course',
    title: 'JavaScript: From Beginner to Pro',
    shortDescription: 'Master JavaScript from fundamentals to advanced concepts',
    description: 'Complete JavaScript course covering ES6+, async programming, DOM manipulation, and modern JavaScript patterns.',
    instructor: { name: 'Thomas Anderson', avatar: '👨‍💻', title: 'JavaScript Expert', students: 38400 },
    level: 'Beginner',
    duration: '46 hours',
    lessons: 156,
    rating: 4.8,
    students: 38400,
    price: 84.99,
    discountedPrice: 42.49,
    featured: false,
    category: 'Web Development',
    tags: ['JavaScript', 'ES6', 'DOM', 'Async', 'Programming'],
    image: '⚡',
    curriculum: [
      { title: 'JavaScript Basics', lessons: 22 },
      { title: 'ES6+ Features', lessons: 24 },
      { title: 'DOM Manipulation', lessons: 18 },
      { title: 'Async JavaScript', lessons: 20 },
      { title: 'OOP in JavaScript', lessons: 16 },
      { title: 'Projects & Practice', lessons: 18 }
    ],
    features: ['50+ coding challenges', 'Real projects', 'ES6+ mastery', 'Interview prep']
  }
];

// Updated categories with accurate course counts
export const categories = [
  { id: 1, name: 'Web Development', icon: '🌐', count: coursesData.filter(c => c.category === 'Web Development').length },
  { id: 2, name: 'Data Science', icon: '📊', count: coursesData.filter(c => c.category === 'Data Science').length },
  { id: 3, name: 'Mobile Development', icon: '📱', count: coursesData.filter(c => c.category === 'Mobile Development').length },
  { id: 4, name: 'Backend Development', icon: '⚙️', count: coursesData.filter(c => c.category === 'Backend Development').length },
  { id: 5, name: 'DevOps', icon: '🔧', count: coursesData.filter(c => c.category === 'DevOps').length },
  { id: 6, name: 'AI & Machine Learning', icon: '🤖', count: coursesData.filter(c => c.category === 'AI & Machine Learning').length },
  { id: 7, name: 'Blockchain', icon: '⛓️', count: coursesData.filter(c => c.category === 'Blockchain').length },
  { id: 8, name: 'Security', icon: '🔒', count: coursesData.filter(c => c.category === 'Security').length },
];

export const userProgress = {
  coursesEnrolled: 3,
  coursesCompleted: 1,
  currentStreak: 7,
  totalHoursLearned: 84,
  certificates: 1,
  skillPoints: 1250,
};
