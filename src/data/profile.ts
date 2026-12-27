export type SkillCategory = 'Frontend' | 'Backend' | 'Cloud & Data' | 'Tools';

export type ProjectCategory = 'Web Apps' | 'Systems' | 'Cloud & API';

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  location: string;
  period: string;
  summary: string;
  highlights: string[];
}

export interface EducationItem {
  id: string;
  degree: string;
  specialization: string;
  institution: string;
  board: string;
  year: string;
  score: string;
}

export interface SkillItem {
  id: string;
  name: string;
  category: SkillCategory;
  level: number;
  years: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  category: ProjectCategory;
  year: string;
  role: string;
  impact: string;
  stack: string[];
  image: string;
  overview: string;
  architecture: string[];
  repoUrl: string;
  liveUrl: string;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  year: string;
  credentialId: string;
}

export interface LanguageItem {
  id: string;
  language: string;
  read: boolean;
  write: boolean;
  speak: boolean;
}

export interface BioDataDetails {
  fullName: string;
  registerNumber: string;
  dateOfBirth: string;
  gender: string;
  nationality: string;
  religion: string;
  maritalStatus: string;
  bloodGroup: string;
  fatherName: string;
  fatherOccupation: string;
  motherName: string;
  motherOccupation: string;
  siblings: string;
  permanentAddress: string;
  presentAddress: string;
  areasOfInterest: string[];
  strengths: string[];
  hobbies: string[];
  languages: LanguageItem[];
  declarationText: string;
  declarationPlace: string;
  declarationDate: string;
}

export interface ProfileData {
  name: string;
  headline: string;
  tagline: string;
  summary: string;
  location: string;
  availability: string;
  email: string;
  phone: string;
  website: string;
  github: string;
  linkedin: string;
  portraitUrl: string;
  cgpaLabel: string;
  degreeShort: string;
  graduationYear: string;
  experiences: ExperienceItem[];
  education: EducationItem[];
  skills: SkillItem[];
  projects: ProjectItem[];
  certifications: CertificationItem[];
  leadership: string[];
  bioData: BioDataDetails;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  createdAt: string;
}

export const STORAGE_KEY = 'hv_dossier_profile_v1';
export const MESSAGES_STORAGE_KEY = 'hv_dossier_messages_v1';

export const DEFAULT_PROFILE: ProfileData = {
  name: 'Hemanth Vasanth',
  headline: 'Software Engineering',
  tagline:
    'Computer Science and Engineering undergraduate skilled in Java and C programming, with strong problem-solving abilities and teamwork skills. Passionate about software development, learning new technologies.',
  summary:
    'Computer Science and Engineering undergraduate with a strong foundation in Java programming, problem-solving, and logical thinking. Skilled in teamwork, quick learning, and adaptability, with the ability to learn new technologies and work effectively in collaborative environments.',
  location: 'Shimoga, Karnataka, India',
  availability: 'B.E. Computer Science · Semester 5',
  email: 'hemanthvasanth18@gmail.com',
  phone: '+91-7975993445',
  website: 'hemanthvasanth.dev',
  github: 'github.com/hemanthvasanth11-max',
  linkedin: 'linkedin.com/in/hemanthvasanth-hemanthvasanth-a2802a346',
  portraitUrl: './assets/aistudio/image_42e3f784.png',
  cgpaLabel: '8.1',
  degreeShort: 'B.E. Computer Science',
  graduationYear: '2024',
  experiences: [
    {
      id: 'exp-1',
      role: 'Software Engineering Intern',
      organization: 'Kaveri Digital Systems',
      location: 'Bengaluru, India',
      period: 'May 2025 – Aug 2025',
      summary:
        'Built internal operational dashboards and automated reporting workflows for a logistics platform serving regional distribution hubs.',
      highlights: [
        'Reduced invoice reconciliation time by 38% by designing a batch CSV validator and keyboard-accessible review table.',
        'Re-architected six REST API endpoints with indexed PostgreSQL queries, cutting median latency from 420 ms to 95 ms.',
        'Authored semantic HTML/CSS print templates for automated PDF dispatch manifests used across 14 warehouses.',
      ],
    },
    {
      id: 'exp-2',
      role: 'Web Development Intern',
      organization: 'Deccan Civic Labs',
      location: 'Remote',
      period: 'Jun 2024 – Aug 2024',
      summary:
        'Collaborated with researchers and designers to publish accessible public-data microsites and mobile-friendly citizen forms.',
      highlights: [
        'Delivered a multi-page municipal transit directory achieving a 99/100 Lighthouse accessibility score on mobile devices.',
        'Replaced legacy jQuery DOM tables with modular vanilla JavaScript components, trimming initial bundle weight by 54%.',
        'Established automated WCAG contrast checks and cross-browser verification notes in the team contribution guide.',
      ],
    },
  ],
  education: [
    {
      id: 'edu-1',
      degree: 'B.E. Computer Science & Engineering',
      specialization: 'Systems & Web Engineering',
      institution: 'PES Institute of Technology & Management',
      board: 'Visvesvaraya Technological University',
      year: '2022 – 2026',
      score: '8.94 CGPA',
    },
    {
      id: 'edu-2',
      degree: 'Pre-University (Class XII)',
      specialization: 'Physics, Chemistry, Mathematics & CS',
      institution: 'National Public Senior Secondary College',
      board: 'Karnataka PU Board',
      year: '2022',
      score: '95.6%',
    },
    {
      id: 'edu-3',
      degree: 'Secondary School (Class X)',
      specialization: 'General Curriculum',
      institution: 'Vidya Mandir High School',
      board: 'CBSE',
      year: '2020',
      score: '94.2%',
    },
  ],
  skills: [
    { id: 'sk-1', name: 'HTML5 & Semantic Markup', category: 'Frontend', level: 96, years: '4 yrs' },
    { id: 'sk-2', name: 'CSS3, Responsive Grid & Print CSS', category: 'Frontend', level: 93, years: '4 yrs' },
    { id: 'sk-3', name: 'JavaScript (ES2023) & jQuery', category: 'Frontend', level: 91, years: '3.5 yrs' },
    { id: 'sk-4', name: 'TypeScript & React 19', category: 'Frontend', level: 88, years: '2.5 yrs' },
    { id: 'sk-5', name: 'Node.js & Express REST APIs', category: 'Backend', level: 85, years: '2.5 yrs' },
    { id: 'sk-6', name: 'Python & FastAPI', category: 'Backend', level: 80, years: '2 yrs' },
    { id: 'sk-7', name: 'Java & Data Structures', category: 'Backend', level: 84, years: '3 yrs' },
    { id: 'sk-8', name: 'PostgreSQL & Relational Modeling', category: 'Cloud & Data', level: 86, years: '2.5 yrs' },
    { id: 'sk-9', name: 'Cloud Run, Docker & CI/CD', category: 'Cloud & Data', level: 78, years: '1.5 yrs' },
    { id: 'sk-10', name: 'Firebase & Static Cloud Hosting', category: 'Cloud & Data', level: 82, years: '2 yrs' },
    { id: 'sk-11', name: 'Git, GitHub & Code Review', category: 'Tools', level: 92, years: '3.5 yrs' },
    { id: 'sk-12', name: 'Figma, Accessibility & Testing', category: 'Tools', level: 83, years: '2 yrs' },
  ],
  projects: [
    {
      id: 'proj-1',
      title: 'Campus Ledger',
      subtitle: 'Department Budget & Expense Portal',
      category: 'Web Apps',
      year: '2025',
      role: 'Lead Full-Stack Developer',
      impact: 'Adopted by 6 student clubs managing 180+ annual receipts',
      stack: ['React', 'TypeScript', 'Tailwind CSS', 'Node.js', 'PostgreSQL'],
      image: '/src/assets/images/project_campus_ledger_1798369904068.jpg',
      overview:
        'A clean double-entry ledger web application replacing spreadsheet reimbursements for university labs and student committees, featuring printable audit statements and role-based sign-off.',
      architecture: [
        'Structured relational schema separating line-items, cost centers, and approval audit logs.',
        'Server-side validation and atomic transactions preventing duplicate reimbursement claims.',
        'Dedicated A4 print stylesheet generating clean quarterly financial summaries with zero extra software.',
      ],
      repoUrl: 'https://github.com/hemanthvasanth/campus-ledger',
      liveUrl: 'https://hemanthvasanth.dev/campus-ledger',
    },
    {
      id: 'proj-2',
      title: 'MetroLine Live',
      subtitle: 'Commuter Arrival & Route Directory',
      category: 'Cloud & API',
      year: '2025',
      role: 'Backend & Frontend Engineer',
      impact: 'Sub-120 ms cached route lookup across 68 station nodes',
      stack: ['JavaScript', 'Express', 'Redis', 'REST API', 'Cloud Run'],
      image: '/src/assets/images/project_transit_telemetry_1798369903883.jpg',
      overview:
        'A lightweight commuter web guide that computes shortest transfer routes, estimates platform headways, and caches timetable snapshots for reliable low-bandwidth mobile access.',
      architecture: [
        'Graph-based Dijkstra routing engine with interchange penalty weighting.',
        'ETag caching and service worker fallback keeping schedules accessible inside underground stations.',
        'Containerized deployment on Google Cloud Run with zero-downtime rollout scripts.',
      ],
      repoUrl: 'https://github.com/hemanthvasanth/metroline-live',
      liveUrl: 'https://hemanthvasanth.dev/metroline-live',
    },
    {
      id: 'proj-3',
      title: 'Archivium Sheet',
      subtitle: 'Document & Bio-Data Typesetting Engine',
      category: 'Web Apps',
      year: '2024',
      role: 'Creator & Designer',
      impact: 'Used by 140+ peers for placement resumes and lab records',
      stack: ['HTML5', 'CSS3', 'jQuery', 'LocalStorage', 'Print Media CSS'],
      image: '/src/assets/images/project_docu_vault_1798369905274.jpg',
      overview:
        'A browser-native multi-page dossier builder engineered for college assignments and placement drives. Allows students to edit structured tables, export JSON backups, and print exact A4 PDFs.',
      architecture: [
        'Zero-backend persistence using versioned LocalStorage snapshots with JSON import/export.',
        'Responsive Swiss grid translating cleanly from desktop screen to paginated A4 print sheets.',
        'Accessible keyboard navigation and live client-side validation across every personal field.',
      ],
      repoUrl: 'https://github.com/hemanthvasanth/archivium-sheet',
      liveUrl: 'https://hemanthvasanth.dev/archivium-sheet',
    },
    {
      id: 'proj-4',
      title: 'CoastWatch Node',
      subtitle: 'Environmental Sensor Ingestion Pipeline',
      category: 'Systems',
      year: '2024',
      role: 'Systems Programmer',
      impact: '99.4% ingestion reliability across 12 simulated stations',
      stack: ['Python', 'SQLite', 'Docker', 'HTML5', 'REST API'],
      image: '/src/assets/images/project_weather_grid_1798369905177.jpg',
      overview:
        'A compact telemetry collector and historical query console aggregating wind velocity, pressure, and humidity readings from distributed coastal weather nodes with anomaly alerts.',
      architecture: [
        'Buffered batch ingestion worker handling intermittent network drops gracefully.',
        'Downsampled hourly rollups keeping multi-month queries under 40 ms on minimal hardware.',
        'Clean tabular archive exportable to CSV for academic lab analysis.',
      ],
      repoUrl: 'https://github.com/hemanthvasanth/coastwatch-node',
      liveUrl: 'https://hemanthvasanth.dev/coastwatch-node',
    },
  ],
  certifications: [
    {
      id: 'cert-1',
      title: 'Google Cloud Associate Cloud Engineer',
      issuer: 'Google Cloud',
      year: '2025',
      credentialId: 'GCP-ACE-48219',
    },
    {
      id: 'cert-2',
      title: 'Responsive Web Design & Accessibility',
      issuer: 'freeCodeCamp',
      year: '2024',
      credentialId: 'FCC-RWD-77102',
    },
    {
      id: 'cert-3',
      title: 'JavaScript Algorithms & Data Structures',
      issuer: 'freeCodeCamp',
      year: '2024',
      credentialId: 'FCC-JSA-55043',
    },
    {
      id: 'cert-4',
      title: 'Relational Database Design with PostgreSQL',
      issuer: 'Coursera · University of Michigan',
      year: '2024',
      credentialId: 'UMICH-SQL-91204',
    },
    {
      id: 'cert-5',
      title: 'Introduction to Linux & Shell Scripting',
      issuer: 'Linux Foundation',
      year: '2023',
      credentialId: 'LFS-101-66420',
    },
    {
      id: 'cert-6',
      title: 'Problem Solving & Algorithms (Gold)',
      issuer: 'NPTEL · IIT Kharagpur',
      year: '2023',
      credentialId: 'NPTEL-23CS-8831',
    },
  ],
  leadership: [
    'Technical Coordinator, Department Web & Open-Source Society (2024 – 2025), mentoring 45+ sophomores in HTML, CSS, and Git.',
    'Finalist, Smart Campus Civic Hackathon 2025 among 62 participating university teams.',
    'Volunteer peer tutor for Data Structures and Database Management Systems lab sessions.',
  ],
  bioData: {
    fullName: 'Hemanth Vasanth',
    registerNumber: '4PM24CS057',
    dateOfBirth: '28 August 2006',
    gender: 'Male',
    nationality: 'Indian',
    religion: 'Hindu',
    maritalStatus: 'Single',
    bloodGroup: 'B Positive',
    fatherName: 'Vasanth Kumar R.',
    fatherOccupation: 'Civil Engineer',
    motherName: 'Lakshmi Vasanth',
    motherOccupation: 'Mathematics Educator',
    siblings: '1 Younger Sister (Undergraduate Student)',
    permanentAddress: `uddada Odeya Nivasa,
Near Chowdamma Temple,
Kumbar Gundi,
VTC Shimoga,
PO: Shimoga Doddapete,
Sub District Shimoga,
District: Shimoga,
State: Karnataka
PIN Code: 577202`,
    presentAddress: '',
    areasOfInterest: [
      'Full-Stack Web Engineering',
      'Distributed Systems & Cloud Hosting',
      'Accessible Interface Design',
      'Database Optimization',
    ],
    strengths: [
      'Structured problem decomposition and clean documentation',
      'Consistent deadline discipline across individual and team deliverables',
      'Clear technical writing and peer mentoring',
    ],
    hobbies: [
      'Architectural photography',
      'Open-source documentation reading',
      'Distance running and badminton',
      'Classical instrumental music',
    ],
    languages: [
      { id: 'lang-1', language: 'English', read: true, write: true, speak: true },
      { id: 'lang-2', language: 'Kannada', read: true, write: true, speak: true },
      { id: 'lang-3', language: 'Hindi', read: true, write: true, speak: true },
      { id: 'lang-4', language: 'Tamil', read: false, write: false, speak: true },
    ],
    declarationText:
      'I hereby declare that all the information and particulars furnished above are true, complete, and correct to the best of my knowledge and belief.',
    declarationPlace: 'Bengaluru, Karnataka',
    declarationDate: '27 December 2026',
  },
};

export function loadProfile(): ProfileData {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PROFILE;
    const parsed = JSON.parse(raw) as Partial<ProfileData>;
    return {
      ...DEFAULT_PROFILE,
      ...parsed,
      bioData: {
        ...DEFAULT_PROFILE.bioData,
        ...(parsed.bioData || {}),
      },
    };
  } catch {
    return DEFAULT_PROFILE;
  }
}

export function saveProfile(profile: ProfileData): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(profile));
  } catch {
    // Ignore storage quota errors in restricted browsing contexts.
  }
}

export function resetProfile(): ProfileData {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore.
  }
  return DEFAULT_PROFILE;
}

export function loadMessages(): ContactMessage[] {
  try {
    const raw = localStorage.getItem(MESSAGES_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveMessages(messages: ContactMessage[]): void {
  try {
    localStorage.setItem(MESSAGES_STORAGE_KEY, JSON.stringify(messages));
  } catch {
    // Ignore.
  }
}
