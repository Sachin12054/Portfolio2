import { ExperienceItem } from '@/types/project';

export const experiences: ExperienceItem[] = [
  {
    id: 'prodisyn-internship',
    company: 'ProDiSyn Innovations Pvt. Ltd.',
    role: 'Full Stack Intern',
    duration: 'June 2026 – December 2026',
    location: 'India',
    productName: 'AirSensAI Platform',
    summary:
      'Backend engineering and API reliability work for AirSensAI, handling sensor telemetry, AQI/environmental data endpoints, authentication, and transactional PostgreSQL persistence.',
    responsibilities: [
      'Developed and enhanced RESTful APIs using Django REST Framework for core platform workflows.',
      'Implemented user management, device registration, location tracking, and sensor telemetry / environmental AQI data endpoints.',
      'Implemented JWT-based authentication and role-based API permissions for secure endpoint authorization.',
      'Integrated PostgreSQL (backed by AWS RDS) for persistent relational application and telemetry storage.',
      'Improved telemetry ingestion workflows using transactional database operations to protect data integrity and prevent duplicate records during concurrent requests.',
      'Maintained API reliability through endpoint validation and structured error handling.',
    ],
    technologies: [
      'Python',
      'Django',
      'Django REST Framework',
      'PostgreSQL',
      'JWT',
      'REST APIs',
      'AWS RDS',
    ],
    note: 'AirSensAI platform work was performed as part of the ProDiSyn Innovations internship.',
  },
];
