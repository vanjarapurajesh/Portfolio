import type { Project, Skill, Experience, Education, Certification } from './types';

export const personalInfo = {
  name: 'VANJARAPU RAJESH',
  title: 'PYTHON DEVELOPER | ASPIRING ML ENGINEER',
  tagline: 'I build Python applications and explore machine learning.',
  email: 'rajeshvanjarapu5@gmail.com',
  phone: '+91-9346345700',
  location: 'Srikakulam, India',
  github: 'https://github.com/vanjarapurajesh',
  linkedin: 'https://linkedin.com/in/vanjarapurajesh',
  resumeFileName: 'MYRESUME.pdf',
  introduction: 'I’m a Computer Science and Engineering graduate from Srikakulam. I built OpenDraft to help job seekers create résumés for free, and MovieMagic to explore how a booking system handles seat availability and notifications. My internships gave me hands-on experience with Python, AWS and machine learning.'
};

export const skillsList: Skill[] = [
  // Programming Languages
  { name: 'Python', category: 'languages' },
  { name: 'Java', category: 'languages' },
  { name: 'SQL', category: 'languages' },
  
  // Frontend Technologies
  { name: 'HTML5', category: 'frontend' },
  { name: 'CSS3', category: 'frontend' },
  { name: 'JavaScript', category: 'frontend' },

  // Backend & Frameworks
  { name: 'Flask', category: 'backend' },
  
  // Databases
  { name: 'MySQL', category: 'databases' },
  { name: 'Amazon DynamoDB', category: 'databases' },
  
  // Cloud & DevOps
  { name: 'AWS EC2', category: 'cloud' },
  { name: 'AWS S3', category: 'cloud' },
  { name: 'AWS Lambda', category: 'cloud' },
  { name: 'AWS SNS', category: 'cloud' },
  { name: 'AWS IAM', category: 'cloud' },
  { name: 'AWS CloudWatch', category: 'cloud' },
  
  // Tools & Platforms
  { name: 'VS Code', category: 'tools' },
  { name: 'Git', category: 'tools' },
  { name: 'GitHub', category: 'tools' },
  { name: 'Microsoft Word', category: 'tools' },
  { name: 'Microsoft Excel', category: 'tools' },
  { name: 'Microsoft PowerPoint', category: 'tools' },
  
  // Operating Systems
  { name: 'Windows', category: 'os' },
  { name: 'Linux', category: 'os' },
  
  // Concepts
  { name: 'OOP', category: 'concepts' },
  { name: 'REST APIs', category: 'concepts' },
  { name: 'Data Structures', category: 'concepts' }
];

export const experienceList: Experience[] = [
  {
    role: 'Artificial Intelligence & Machine Learning Intern',
    organization: 'Maincrafts Technology (Remote)',
    duration: 'Aug 2026 – Sep 2026',
    responsibilities: [
      'Worked on practical AI and machine learning projects, translating concepts from the internship into Python programs.',
      'Used Python to break project requirements into smaller programming tasks and work through the logic behind each solution.'
    ]
  },
  {
    role: 'Python Programming Intern',
    organization: 'CodSoft (Remote)',
    duration: 'Nov 2025 – Dec 2025',
    responsibilities: [
      'Completed 5+ programming assignments during a four-week virtual internship, building small applications in Python.',
      'Debugged the applications by comparing their output with the expected behavior and correcting the logic behind errors.'
    ]
  },
  {
    role: 'AWS Cloud Intern',
    organization: 'SmartBridge Educational Services (Remote)',
    duration: 'May 2025 – Aug 2025',
    responsibilities: [
      'Deployed and tested web applications on Amazon EC2, using S3 for storage and AWS Lambda for serverless tasks.',
      'Managed 100+ test records in DynamoDB to check how applications stored and retrieved data.',
      'Used CloudWatch to monitor application behavior during testing. Across the internship, I identified 10+ functionality and performance issues.'
    ]
  }
];

export const projectsList: Project[] = [
  {
    id: 'quantumsecurechat',
    title: 'Quantum-Enhanced Secured Data Framework',
    description: 'A JavaFX desktop prototype for encrypted messaging and file transfers.',
    technologies: ['Java', 'JavaFX', 'AES', 'BB84 simulation', 'Post-quantum cryptography'],
    features: [
      'Combined a BB84 key distribution simulation with AES encryption and explored post-quantum cryptography concepts.',
      'Supported text messages, multimedia and encrypted files in a JavaFX interface.',
      'Measured encryption and decryption times across file sizes and used SHA-256 to process entropy for key generation.'
    ],
    githubUrl: 'https://github.com/vanjarapurajesh/QUANTUM-ENHANCED-DATA-FRAME-WORK'
  },
  {
    id: 'opendraft',
    title: 'OpenDraft – AI-Powered Resume Builder',
    description: 'A free résumé builder with live previews and writing assistance that runs in the browser.',
    technologies: ['JavaScript', 'Node.js', 'HTML5', 'CSS3', 'WebLLM', 'Supabase', 'PostgreSQL', 'Brevo SMTP', 'GitHub', 'Render'],
    features: [
      'Built customizable templates, real-time previews and ATS keyword analysis.',
      'Integrated Supabase authentication and PostgreSQL to save résumés in user accounts.',
      'Configured Brevo SMTP for email verification and password recovery.',
      'Added browser-based AI writing assistance and PDF, DOCX, JSON and TXT exports.'
    ],
    githubUrl: 'https://github.com/vanjarapurajesh/OpenDraft',
    liveUrl: 'https://0pendraft.vercel.app/'
  },
  {
    id: 'moviemagic',
    title: 'MovieMagic – Online Movie Ticket Booking System',
    description: 'A Flask application for browsing movies, choosing seats and confirming bookings.',
    technologies: ['Python', 'Flask', 'AWS EC2', 'Amazon DynamoDB', 'AWS SNS'],
    features: [
      'Built the movie listings, seat selection and booking confirmation screens.',
      'Tracked seat availability and bookings in DynamoDB using 100+ test records.',
      'Deployed the app on EC2 and configured SNS notifications for 50+ test bookings.'
    ],
    githubUrl: 'https://github.com/vanjarapurajesh/movieMagic'
  }
];

export const certificationsList: Certification[] = [
  { title: 'AWS Certified Cloud Practitioner', issuer: 'Amazon Web Services' },
  { title: 'Introduction to Internet of Things (NPTEL)', issuer: 'IIT Kharagpur' },
  { title: 'Cloud Computing Fundamentals and Generative AI', issuer: 'Google Cloud' },
  { title: 'Data Structures and Algorithms', issuer: 'GeeksforGeeks' },
  { title: 'Build with Codex', issuer: 'GeeksforGeeks' },
  { title: 'Data Analytics Job Simulation', issuer: 'Deloitte' }
];

export const achievementsList: string[] = [
  'Published a peer-reviewed research paper comparing ChatGPT and DeepSeek.',
  'Built a movie booking application with Python, Flask and AWS and a secure messaging prototype in JavaFX.'
];

export const educationList: Education[] = [
  {
    degree: 'B.Tech - Computer Science & Engineering',
    major: 'Computer Science & Engineering',
    institution: 'Aditya Institute of Technology and Management, Tekkali',
    university: 'JNTUGV, Vizianagaram',
    cgpa: '7.44',
    duration: '2022 – 2026'
  },
  {
    degree: 'Intermediate (MPC)',
    major: 'MPC',
    institution: 'AP Model School & Jr. College, Edulavalasa',
    university: 'State Board',
    cgpa: 'Percentage: 57.7%',
    duration: '2020 – 2022'
  },
  {
    degree: 'SSC',
    major: 'General',
    institution: 'AP Model School & Jr. College, Edulavalasa',
    university: 'State Board',
    cgpa: 'Percentage: 81%',
    duration: '2020'
  }
];

export const softSkills: string[] = [
  'Problem Solving',
  'Analytical Thinking',
  'Team Collaboration',
  'Communication Skills',
  'Time Management',
  'Adaptability'
];

export const languagesList: string[] = [
  'Telugu (Native)',
  'English',
  'Hindi'
];

export const interestsList: string[] = [
  'Listening to Music',
  'Sky Photography / Capturing the Sky',
  'Exploring New Technologies'
];
