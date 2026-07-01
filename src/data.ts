import { Project, Experience, Skill } from './types';

export const PERSONAL_INFO = {
  name: 'Batti Chandan Singh',
  title: 'Android & Full-Stack Developer',
  tagline: 'Sculpting high-performance mobile architectures and fluid, responsive web platforms.',
  email: 'chandhansingh854@gmail.com',
  phone: '+91 8341384315',
  github: 'https://github.com/BATTI-CHANDAN-SINGH',
  linkedin: 'https://www.linkedin.com/in/chandan-singh-batti-3815772b9/',
  leetcode: 'https://leetcode.com/u/Batti-chandan-singh/',
  bio: 'Computer Science sophomore at SR University with deep competence in Android SDK, Kotlin, and Jetpack Compose. Active builder of physical computing systems (Raspberry Pi/Arduino IoT) and modern interactive React interfaces.',
  location: 'Warangal (Telangana), India',
  cgpa: '8.52/10',
  availability: 'Open for developer collaborations, internships, and technical projects'
};

export const PROJECTS: Project[] = [
    {
    id: 'DriveLegal',
    title: 'DriveLegal - AI Road Safety Law & Compounding Dashboard',
    description: 'Built an NLP-based chatbot module for traffic-law queries using pattern matching and predefined response logic.',
    longDescription: 'DriveLegal is an AI-powered Traffic Law Education & Compounding Dashboard. It helps users understand traffic violations, calculate compounding fees based on government regulations, and learn traffic laws through an interactive quiz system. The application operates in offline-first mode with optional synchronization to live government databases.',
    image: 'https://github.com/BATTI-CHANDAN-SINGH/DriveLegal/blob/main/logo.png?raw=true',
    tags: ['Python', 'HTML5, CSS3, JavaScript (Vanilla)', 'Service Worker, Manifest(PWA)'],
    demoUrl: '#',
    githubUrl: 'https://github.com/BATTI-CHANDAN-SINGH/DriveLegal',
    featured: true,
    role: 'AI Developer',
    duration: 'Feb 2026',
    metrics: [
      { label: 'Module', value: 'AI chatbot' },
      { label: 'Segmentation', value: 'AI / NLP Chatbot Segment' },
      { label: 'Purpose', value: 'Offline-first capability' }
    ]
  },
  {
    id: 'ezposara-robot',
    title: 'EzpoSara AI Robot',
    description: 'Autonomous Raspberry Pi verification robot utilizing embedded OpenCV models and face recognition modules.',
    longDescription: 'EzpoSara is an AI-powered physical robotic console engineered for secure student identity matching in testing halls and election terminals. Operating on a Raspberry Pi 5 core under Linux, it executes real-time face comparison pipelines, automated audio instructions, and self-guided path traversals safely, bypassing structural impersonation strategies.',
    image: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=800&q=80',
    tags: ['Raspberry Pi 5', 'OpenCV', 'Python', 'Linux Platform', 'Speech Interaction', 'Sensors Hub'],
    demoUrl: '#',
    githubUrl: 'https://github.com/BATTI-CHANDAN-SINGH',
    featured: true,
    role: 'Lead Systems Developer',
    duration: 'Ongoing',
    metrics: [
      { label: 'Compute Core', value: 'Raspberry Pi 5' },
      { label: 'Processing', value: 'OpenCV On-Device' },
      { label: 'Status Code', value: 'Active / Build' }
    ]
  },
  {
    id: 'ctrl-alt-bharath',
    title: 'Ctrl-Alt-Bharath Portal',
    description: 'High-performance interactive web portal implementing sophisticated 3D panels and premium fluid templates.',
    longDescription: 'Ctrl-Alt-Bharath is a highly polished custom portfolio platform designed with modern nested graphical panels, custom typography, and high-contrast styling. Deployed server-side and fully optimized, it features responsive design structures that render fluidly across modern devices.',
    image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80',
    tags: ['HTML5', 'CSS3', 'JavaScript', 'React.js', 'Vercel Node', '3D UI Modules'],
    demoUrl: '#',
    githubUrl: 'https://github.com/BATTI-CHANDAN-SINGH/Ctrl-Alt-Bharath',
    featured: true,
    role: 'Frontend Architect',
    duration: 'Sep 2025',
    metrics: [
      { label: 'Framework', value: 'React.js' },
      { label: 'Platform Engine', value: 'Vercel Link' },
      { label: 'Design Aspect', value: '3D Layout' }
    ]
  },
  {
    id: 'ai-transportation',
    title: 'AI-Transportation Console',
    description: 'Intelligent multi-tier public transit security network utilizing smart sensors and React telemetry tables.',
    longDescription: 'An end-to-end intelligent transit safety terminal checking for physical smoking issues, accessibility seat allocations, brake mechanical telemetry, and tire structural friction on-board. Built with React dashboard monitors connected to local simulated Arduino hardware loops.',
    image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=800&q=80',
    tags: ['Python Core', 'Arduino IDE', 'React', 'Tinker CAD', 'IoT Nodes', 'Sensors'],
    demoUrl: '#',
    githubUrl: 'https://github.com/BATTI-CHANDAN-SINGH/AI-Transportation-System',
    featured: true,
    role: 'Embedded Systems Lead',
    duration: 'Feb 2025',
    metrics: [
      { label: 'Microcontroller', value: 'Arduino Uno' },
      { label: 'Telemetry API', value: 'React Streams' },
      { label: 'Accolade', value: 'Runner-Up Award' }
    ]
  },
  {
    id: 'fake-currency',
    title: 'Fake Currency Detector (CNN)',
    description: 'Deep learning computer vision network optimized for detecting counterfeit bank currency notes.',
    longDescription: 'Designed and implemented a CNN classification sequence to verify authentic paper notes from simulated counterfeit prints. Composes pixel scaling, local color channel histograms, data augmentation, and model checkpoints to yield high-contrast precision scores.',
    image: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=800&q=80',
    tags: ['Python CLI', 'OpenCV SDK', 'TensorFlow / CNN', 'Image Preprocessing', 'Metrics Evaluation'],
    demoUrl: '#',
    githubUrl: 'https://github.com/BATTI-CHANDAN-SINGH/Fake-Currency-Detection-using-CNN',
    featured: false,
    role: 'ML Developer',
    duration: 'Feb 2024',
    metrics: [
      { label: 'Model Layers', value: 'CNN Sequential' },
      { label: 'Segmentation', value: 'OpenCV Grids' },
      { label: 'Dataset Size', value: 'Balanced Samples' }
    ]
  }
];

export const EXPERIENCES: Experience[] = [
  {
    id: 'google-android-intern',
    role: 'Google Android Developer Intern',
    company: 'Google Android Virtual Internship (AICTE - Edu Skills)',
    location: 'Remote program, India',
    duration: 'Jan 2026 – Mar 2026',
    description: 'Developed modern Android interfaces and local storage patterns conforming to modern architectural guidelines.',
    points: [
      'Developed fluid and lightweight Android applications using Kotlin, Jetpack Compose, and Material Design UI specifications.',
      'Sourced local persistence registers using Room Database structures alongside asynchronous Flow managers.',
      'Engineered clean lifecycle dependencies using ViewModel, LiveData, and background WorkManagers to organize async API events.',
      'Concluded scheduled project evaluations, code reviews, and milestones presenting production-standard Android competence.'
    ],
    skills: ['Kotlin', 'Jetpack Compose', 'Room Database', 'StateFlow', 'ViewModel', 'WorkManager', 'Android Studio', 'Material UI']
  }
];

export const SKILLS: Skill[] = [
  // Frontend & Mobile development
  { name: 'Kotlin & Jetpack Compose', category: 'frontend', percentage: 92, level: 'Expert', description: 'Fluid declarative screens, state-hoisting, coroutine flows.' },
  { name: 'React.js & JavaScript', category: 'frontend', percentage: 94, level: 'Expert', description: 'Functional components, hooks, asynchronous state cycles.' },
  { name: 'HTML5 & CSS3', category: 'frontend', percentage: 95, level: 'Expert', description: 'Custom layouts, modern flex/grid spacing, and Tailwind CSS styles.' },
  { name: 'Material Design UI', category: 'frontend', percentage: 90, level: 'Advanced', description: 'Adaptive color mapping, typography guidelines, reactive motion presets.' },

  // Backend / Database
  { name: 'SQL & PLSQL', category: 'backend', percentage: 88, level: 'Advanced', description: 'Nested SELECT optimization, query structures, indexing keys.' },
  { name: 'Room Database & SQLite', category: 'backend', percentage: 86, level: 'Advanced', description: 'Entity registers, DAO patterns, reactive database observations.' },
  { name: 'Python Systems Scripting', category: 'backend', percentage: 85, level: 'Advanced', description: 'Automated data pipelines, physical computing loops, image wrappers.' },

  // Low Level & Systems
  { name: 'OpenCV & Computer Vision', category: 'systems', percentage: 84, level: 'Advanced', description: 'Face alignments, binary thresh segmentation, video channel buffers.' },
  { name: 'IoT Systems (Raspberry Pi & Arduino)', category: 'systems', percentage: 88, level: 'Advanced', description: 'Physical signal wiring, sensors integrations, hardware communication protocols.' },
  { name: 'Data Structures & Algorithms', category: 'systems', percentage: 85, level: 'Advanced', description: 'Complex graphs, sorting algorithms, priority queues, and optimal time-space trees.' },

  // Tools & DevOps
  { name: 'Git & GitHub / GitLab', category: 'tools', percentage: 92, level: 'Expert', description: 'Safe tree merges, feature branches, pull request procedures.' },
  { name: 'VS Code & Android Studio', category: 'tools', percentage: 94, level: 'Expert', description: 'Plugin tailoring, diagnostic logs, physical layout simulations.' },
  { name: 'Hardware Simulators (Tinker CAD)', category: 'tools', percentage: 86, level: 'Advanced', description: 'Virtual component assemblies, logical waveform checks, PCB patterns.' }
];

// Added Certifications and Responsibilities for robust resume layouts!
export const CERTIFICATIONS = [
  {
    title: 'NIT Warangal Certified',
    description: 'Soft Skill – (ASPIRE) Augmented Summer Training Program for Interview Readiness and Employability',
    hasVerify: true
  },
  {
    title: 'Coursera Certified',
    description: 'Linear Algebra | GenAI for Everyone',
    hasVerify: true
  },
  {
    title: 'Udemy Certified',
    description: 'Learn R and Python Programming for Data Visualization',
    hasVerify: true
  },
  {
    title: 'NIT Jalandhar Certified',
    description: 'EvoML-2025 Summer School on Evolutionary Algorithms and Machine Learning',
    hasVerify: true
  }
];

export const EXTRA_SECTIONS = {
  education: {
    institution: 'SR University',
    degree: 'Bachelor of Technology in Computer Science',
    location: 'Warangal (Telangana), India',
    duration: '2023 - 2027',
    cgpa: '8.52 / 10'
  },
  responsibilities: [
    {
      role: 'Membership Chair at Startup Club',
      institution: 'SR University',
      points: 'Spearheaded membership growth and engagement, building a vibrant and active community'
    },
    {
      role: 'Team Lead at Tech Storm',
      institution: 'AI-based transport project',
      points: 'Managed a team of builders, engineering physical IoT signals and securing the Runner-Up title'
    },
    {
      role: 'Batch Representative',
      institution: '3 Semesters tenure',
      points: 'Bridged communication pathways between the student body and university academic instructors'
    }
  ]
};
