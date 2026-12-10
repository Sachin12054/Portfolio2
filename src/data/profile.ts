export const profile = {
  name: 'Kishore Sachin J G',
  upperName: 'KISHORE SACHIN J G',
  heroLine1: 'KISHORE',
  heroLine2Italic: 'SACHIN',
  heroLine2Outline: 'J G',
  shortName: 'Kishore Sachin',
  monogram: 'KSJG',
  identity: 'AI Engineer / Full-Stack Developer',
  tagline: "Engineering Intelligence. Building What's Next.",
  heroIntro:
    'Computer Science and Artificial Intelligence undergraduate focused on building adaptive AI systems, scalable Python backends, and full-stack software products.',
  availability: 'Coimbatore, India • B.Tech CSE (AI) 2027',
  focusAreas: [
    { label: 'AI / MACHINE LEARNING', code: '01' },
    { label: 'BACKEND ENGINEERING', code: '02' },
    { label: 'FULL-STACK DEVELOPMENT', code: '03' },
    { label: 'LLM APPLICATIONS', code: '04' },
  ],
  summary:
    'Computer Science and Artificial Intelligence undergraduate at Amrita Vishwa Vidyapeetham, Coimbatore (graduating 2027), with practical experience across Python backend engineering, applied machine learning, and full-stack development.',
  statement:
    'Software stands out when strong backend architecture, clean data modeling, and measurable AI systems reinforce one another.',
  education: {
    degree: 'B.Tech Computer Science and Engineering (Artificial Intelligence)',
    institution: 'Amrita Vishwa Vidyapeetham',
    school: 'Amrita School of AI',
    location: 'Coimbatore, India',
    period: '2023 – 2027',
    graduationYear: '2027',
    coursework: [
      'Data Structures & Algorithms',
      'Operating Systems',
      'Database Management Systems',
      'Computer Networks',
      'Machine Learning & Deep Learning',
      'Natural Language Processing',
    ],
  },
  contact: {
    email: 'sachin11jg@gmail.com',
    phone: '+91 8098897234',
    location: 'Coimbatore, India',
    githubUrl: 'https://github.com/Sachin12054',
    githubUsername: 'Sachin12054',
    linkedinUrl: 'https://www.linkedin.com/in/kishore-sachin-j-g/',
    linkedinHandle: 'kishore-sachin-j-g',
  },
  resume: {
    // Place the final PDF at public/resume/Kishore_Sachin_JG_Resume.pdf and set available to true.
    available: false,
    url: '/resume/Kishore_Sachin_JG_Resume.pdf',
    fileName: 'Kishore_Sachin_JG_Resume.pdf',
  },
} as const;

export const navItems = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Ecosystem' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'github-archive', label: 'Archive' },
  { id: 'contact', label: 'Contact' },
] as const;
