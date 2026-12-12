export const personalInfo = {
  name: 'Rollan D. Dazo',
  initials: 'RD',
  location: 'Taguig City, Philippines',
  phone: '09270032473',
  email: 'olandazo37@gmail.com',
  github: '', // Add your GitHub URL here if you have one
  linkedin: 'https://www.linkedin.com/in/rollan-dazo-299606216/',
  tagline: 'Building reliable web applications and improving software quality',
  intro: 'Bachelor of Science in Information Technology student at the Polytechnic University of the Philippines – Taguig Branch with hands-on experience in web application development (PHP, Laravel, MySQL), database management, and basic security testing. Seeking an internship or entry-level role to apply programming, problem-solving, and teamwork skills in a professional environment.',
}

export const education = {
  degree: 'Bachelor of Science in Information Technology',
  institution: 'Polytechnic University of the Philippines – Taguig Branch',
  period: '2023–2027',
  status: 'Expected',
}

export const skills = {
  languages: ['PHP', 'Java', 'C++', 'Python', 'HTML', 'CSS'],
  frameworks: ['Laravel', 'OpenCV'],
  databases: ['MySQL', 'XAMPP'],
  testing: ['Quality Assurance', 'Test Case Design', 'End-to-End Test Automation'],
  security: ['OWASP ZAP', 'Vulnerability Assessment'],
  tools: ['Visual Studio Code', 'Git', 'GitHub', 'Microsoft Word', 'PowerPoint', 'Excel'],
}

export const projects = [
  {
    id: 1,
    title: 'PUP Taguig Admission System',
    shortName: 'PUPTAS',
    type: 'Web Application',
    technologies: ['PHP', 'Laravel', 'MySQL'],
    description: 'A comprehensive web-based admission system developed for applicant registration, document submission, and application status monitoring.',
    contributions: [
      'Web application development using PHP, Laravel, and MySQL',
      'Quality assurance testing across system functionalities',
      'Test cases for grade input validation and dynamic subject functionality',
      'End-to-end test automation for critical system workflows',
      'OWASP ZAP vulnerability assessment of the staging environment',
      'Security findings documentation, severity assessment, and remediation tracking',
    ],
    featured: true,
    links: {
      github: '',
      demo: '',
    },
  },
  {
    id: 2,
    title: 'DiskCare',
    shortName: 'DiskCare',
    type: 'Desktop Tool',
    technologies: ['PowerShell'],
    description: 'A Windows desktop tool combining disk cleanup, monitoring, and directory analysis for system maintenance.',
    features: [
      'Temporary files, Recycle Bin, Windows Update cache, browser cache, and thumbnail cache cleanup',
      'Live disk monitoring including active time, transfer rate, read/write speed, and drive space usage',
      'Directory analyzer with pie chart visualization and size-sorted folder list',
    ],
    featured: true,
    links: {
      github: '',
      demo: '',
    },
  },
  {
    id: 3,
    title: 'FilmCurator',
    shortName: 'FilmCurator',
    type: 'Web Application',
    technologies: ['TMDB API'],
    description: 'A movie recommendation system integrated with TMDB API for personalized film discovery.',
    contributions: [
      'Tested registration with email OTP, login, password reset, search, watchlist, and recommendations',
      'Verified error messages and retry behavior for invalid inputs and network failures',
      'Created user documentation covering setup, features, troubleshooting, and security',
    ],
    featured: false,
    links: {
      github: '',
      demo: '',
    },
  },
  {
    id: 4,
    title: 'Inventory Management System',
    shortName: 'IMS',
    type: 'Console Application',
    technologies: ['C++'],
    description: 'A console-based application for managing product records with full CRUD operations.',
    features: [
      'Add, update, delete, and view product records',
      'Persistent data storage',
      'Input validation and error handling',
    ],
    featured: false,
    links: {
      github: '',
      demo: '',
    },
  },
  {
    id: 5,
    title: 'Virtual Hand Drawing System',
    shortName: 'VHD',
    type: 'Computer Vision',
    technologies: ['Python', 'OpenCV'],
    description: 'A computer vision application that allows users to draw using hand gestures captured through a webcam.',
    features: [
      'Real-time hand detection and tracking using OpenCV',
      'Gesture-based drawing interface',
      'Color selection and canvas clearing',
    ],
    featured: false,
    links: {
      github: '',
      demo: '',
    },
  },
]
