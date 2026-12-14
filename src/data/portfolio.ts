export interface SkillGroup {
  category: 'Technical' | 'Professional' | 'Areas of Interest';
  items: string[];
}

export interface InteractiveSkillItem {
  name: string;
  shortCode: string;
  category: 'Technical' | 'Professional' | 'Areas of Interest';
  description: string;
}

export interface ExperienceItem {
  role: string;
  organization: string;
  location: string;
  period: string;
  description: string;
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  score?: string;
}

export interface ProjectItem {
  title: string;
  badge: string;
  description: string;
  highlights: string[];
  language?: string;
  repoUrl?: string;
  visibility?: 'Public' | 'Private';
  updated?: string;
}

export interface RepoLogItem {
  name: string;
  language: string;
  visibility: 'Public' | 'Private';
  updated: string;
  description?: string;
  url?: string;
}

export interface BeyondCodeGroup {
  category: 'Sports' | 'Hobbies' | 'Languages';
  items: string[];
}

export interface CertificateItem {
  title: string;
  issuer: string;
  date: string;
  credentialId?: string;
  verifyUrl?: string;
  imageUrl?: string;
}

export const portfolioData = {
  profile: {
    name: 'Manoj M',
    tagline: 'DREAM • CODE • INNOVATE',
    headline: 'B.E. CSE (Cybersecurity) Student | Aspiring Web & AI Developer',
    location: 'Erode, Tamil Nadu, India',
    email: 'abi.webuser@gmail.com',
    githubUrl: 'https://github.com/TechSparrow05',
    githubUsername: 'TechSparrow05',
    linkedinUrl: 'https://www.linkedin.com/in/manoj-m-030503am',
    linkedinLabel: 'linkedin.com/in/manoj-m-030503am',
    about:
      'Motivated Computer Science student with strong interest in Artificial Intelligence, Cybersecurity, and Web Development; skilled in Python, Java, HTML, PHP, and MySQL. Passionate about developing innovative software solutions, learning emerging technologies, and contributing through problem-solving and teamwork.',
    careerObjective:
      'To begin my professional career in the IT industry, apply my technical knowledge to real-world projects, continuously improve my programming and problem-solving skills, and contribute to innovative technology solutions.',
    photoUrl: '/manoj-poster.jpg',
    resumeUrl: '/Manoj_M_Resume.pdf',
    resumeFileName: 'Manoj_M_Resume.pdf',
  },
  skills: [
    {
      category: 'Technical',
      items: [
        'Python',
        'Java',
        'HTML',
        'PHP',
        'MySQL',
        'Flask',
        'TensorFlow (internship training)',
        'UI/UX Design',
        'Prompt Engineering',
        'Website Management',
        'Microsoft Office',
      ],
    },
    {
      category: 'Professional',
      items: [
        'Problem Solving',
        'Teamwork and Collaboration',
        'Self-Learning',
        'Adaptability',
        'Creative Thinking',
        'Project Management',
        'Project Support',
        'Multitasking and Organization',
      ],
    },
    {
      category: 'Areas of Interest',
      items: [
        'Artificial Intelligence',
        'Cybersecurity',
        'Web Development',
        'Software Engineering',
      ],
    },
  ] satisfies SkillGroup[],
  interactiveSkills: [
    {
      name: 'Python',
      shortCode: 'PY',
      category: 'Technical',
      description: 'Core programming language for AI/ML, Flask web apps, and security automation.',
    },
    {
      name: 'Java',
      shortCode: 'JV',
      category: 'Technical',
      description: 'Object-oriented programming and foundational software engineering.',
    },
    {
      name: 'HTML',
      shortCode: 'H5',
      category: 'Technical',
      description: 'Semantic web structure and accessible front-end page markup.',
    },
    {
      name: 'PHP',
      shortCode: 'PHP',
      category: 'Technical',
      description: 'Server-side web development used in projects like Online Attendance Management.',
    },
    {
      name: 'MySQL',
      shortCode: 'SQL',
      category: 'Technical',
      description: 'Relational database design, queries, and data management.',
    },
    {
      name: 'Flask',
      shortCode: 'FLK',
      category: 'Technical',
      description: 'Lightweight Python web framework practiced during ETS Academy internship.',
    },
    {
      name: 'TensorFlow',
      shortCode: 'TF',
      category: 'Technical',
      description: 'Hands-on machine learning training through internship projects.',
    },
    {
      name: 'UI/UX Design',
      shortCode: 'UX',
      category: 'Technical',
      description: 'Designing clean, user-friendly interfaces for web apps and tools.',
    },
    {
      name: 'Prompt Engineering',
      shortCode: 'PE',
      category: 'Technical',
      description: 'Certified by AWS & FreeAcademy.ai in crafting effective, secure AI prompts.',
    },
    {
      name: 'Website Management',
      shortCode: 'WEB',
      category: 'Technical',
      description: 'Maintaining, updating, and organizing web content and deployments.',
    },
    {
      name: 'Microsoft Office',
      shortCode: 'MS',
      category: 'Technical',
      description: 'Documentation, spreadsheets, and project reporting.',
    },
    {
      name: 'Artificial Intelligence',
      shortCode: 'AI',
      category: 'Areas of Interest',
      description: 'Building intelligent solutions like PLAGITRACK AI and NLP similarity tools.',
    },
    {
      name: 'Cybersecurity',
      shortCode: 'SEC',
      category: 'Areas of Interest',
      description: 'B.E. specialization, ethical hacking training, and DDoS anomaly detection.',
    },
    {
      name: 'Web Development',
      shortCode: 'DEV',
      category: 'Areas of Interest',
      description: 'Creating responsive, interactive web portals and full-stack applications.',
    },
    {
      name: 'Software Engineering',
      shortCode: 'SWE',
      category: 'Areas of Interest',
      description: 'Structured problem solving, clean architecture, and real-world software delivery.',
    },
    {
      name: 'Problem Solving',
      shortCode: 'PS',
      category: 'Professional',
      description: 'Breaking down complex challenges into practical, testable steps.',
    },
    {
      name: 'Teamwork & Collaboration',
      shortCode: 'TM',
      category: 'Professional',
      description: 'Collaborating effectively in hackathons, college events, and team projects.',
    },
    {
      name: 'Project Management',
      shortCode: 'PM',
      category: 'Professional',
      description: 'Organizing tasks, timelines, and project support from idea to delivery.',
    },
    {
      name: 'Self-Learning',
      shortCode: 'SL',
      category: 'Professional',
      description: 'Quickly picking up new frameworks, AI tools, and security concepts.',
    },
    {
      name: 'Adaptability',
      shortCode: 'AD',
      category: 'Professional',
      description: 'Flexible and ready to contribute across evolving project needs.',
    },
    {
      name: 'Creative Thinking',
      shortCode: 'CT',
      category: 'Professional',
      description: 'Exploring fresh ideas for UI design, safety systems, and automation.',
    },
  ] satisfies InteractiveSkillItem[],
  experience: [
    {
      role: 'Intern',
      organization: 'ETS Academy',
      location: 'Erode',
      period: '10 May 2025 to 27 May 2025',
      description: 'Trained in Python through projects using Flask and TensorFlow.',
    },
  ] satisfies ExperienceItem[],
  certifications: [
    'Python Programming Course — ETS Academy, Erode',
  ],
  certificates: [
    {
      title: 'Cybersecurity & Ethical Hacking (42 Hours)',
      issuer: 'Cappriciosec University',
      date: '07 Jul 2026',
      credentialId: 'f74eca4e3b6538073246',
      imageUrl: '/certificates/cappriciosec-cybersecurity.jpg',
    },
    {
      title: 'Explore and Analyze Data with Python',
      issuer: 'Microsoft',
      date: '10 July 2026',
      imageUrl: '/certificates/microsoft-python-data.jpg',
    },
    {
      title: 'Develop Soft Skills that Industry Demands',
      issuer: 'TCS iON — Tata Consultancy Services',
      date: '22 Apr 2026',
      credentialId: '172427-32108683-1016',
      imageUrl: '/certificates/tcs-ion-soft-skills.jpg',
    },
    {
      title: 'Workshop on Implementing AI Tools for Data Discovery',
      issuer: 'NDLI Club & IIT Kharagpur (AJKKSP College)',
      date: '26 Feb 2026',
      imageUrl: '/certificates/ndli-ai-tools.jpg',
    },
    {
      title: 'Foundations of Prompt Engineering',
      issuer: 'AWS Training & Certification',
      date: '14 Dec 2026',
      imageUrl: '/certificates/aws-prompt-engineering.jpg',
    },
    {
      title: 'Hands-On AI for Cybersecurity (micro)',
      issuer: 'FreeAcademy.ai',
      date: '14 Dec 2026',
      credentialId: 'FA-2026-HOAF-E7PSHY',
      verifyUrl: 'https://freeacademy.ai/verify/FA-2026-HOAF-E7PSHY',
      imageUrl: '/certificates/freeacademy-ai-cybersecurity.jpg',
    },
    {
      title: 'Prompt Engineering Course: Master AI Prompts with Hands-On Practice',
      issuer: 'FreeAcademy.ai',
      date: '13 Dec 2026',
      credentialId: 'FA-2026-PE-XMOP86',
      verifyUrl: 'https://freeacademy.ai/verify/FA-2026-PE-XMOP86',
      imageUrl: '/certificates/freeacademy-prompt-engineering.jpg',
    },
    {
      title: 'Python Programming Course',
      issuer: 'ETS Academy, Erode',
      date: 'May 2025',
    },
  ] satisfies CertificateItem[],
  education: [
    {
      degree: 'B.E. – Computer Science & Engineering (Cybersecurity)',
      institution: 'Erode Sengunthar Engineering College',
      period: 'Present',
    },
    {
      degree: 'Diploma in Computer Science and Engineering',
      institution: 'Annai JKK Sampoorani Ammal Polytechnic College, T.N. Palayam, Gobi',
      period: 'Completed January 2026',
      score: '93.5% CGPA',
    },
    {
      degree: 'SSLC',
      institution: 'A.S.P GHSS School, Anthiyur',
      period: 'March 2021',
    },
  ] satisfies EducationItem[],
  projects: [
    {
      title: 'PLAGITRACK AI — AI-Powered Plagiarism Detection System',
      badge: 'TypeScript • Private',
      language: 'TypeScript',
      visibility: 'Private',
      updated: 'Updated Apr 7',
      description:
        'An AI-powered platform built to identify similarities between documents using text preprocessing, TF-IDF, cosine similarity, and semantic analysis with a clean upload and report interface.',
      highlights: [
        'Document Similarity Detection',
        'Text Preprocessing & TF-IDF',
        'Cosine Similarity & Semantic Analysis',
        'User-Friendly Upload & Report UI',
      ],
    },
    {
      title: 'ATC — DDoS Attack Finder',
      badge: 'Python • Public',
      language: 'Python',
      visibility: 'Public',
      updated: 'Updated Aug 1',
      repoUrl: 'https://github.com/TechSparrow05/ATC---DDoS-Attack-Finder',
      description:
        'A real-time network traffic monitoring and anomaly detection system designed to identify and visualize potential Distributed Denial-of-Service (DDoS) attacks as they happen.',
      highlights: [
        'Real-Time Traffic Monitoring',
        'Anomaly Detection Engine',
        'Live DDoS Visualization',
        'MIT Licensed Open Source',
      ],
    },
    {
      title: 'Women Safety Management System',
      badge: 'Smart India Hackathon Participation',
      description:
        'A system for institutions with secure incident reporting, real-time alerts and location tracking for quick response, aimed at improving emergency assistance and safety awareness.',
      highlights: [
        'Secure Incident Reporting',
        'Real-Time Alerts',
        'Location Tracking',
        'Quick Institutional Response',
      ],
    },
    {
      title: 'ESEC-CYBER-Event-Portal',
      badge: 'TypeScript • Public',
      language: 'TypeScript',
      visibility: 'Public',
      updated: 'Updated Sep 23',
      repoUrl: 'https://github.com/TechSparrow05/ESEC-CYBER-Event-Portal',
      description:
        'Event portal built for Erode Sengunthar Engineering College Cybersecurity department activities and registrations.',
      highlights: [
        'TypeScript Web Architecture',
        'Department Event Portal',
        'Mozilla Public License 2.0',
      ],
    },
    {
      title: 'ATC-Bharat-Climate-Twin',
      badge: 'TypeScript • Private',
      language: 'TypeScript',
      visibility: 'Private',
      updated: 'Updated Aug 8',
      description:
        'AI-powered climate intelligence platform unifying fragmented environmental data from satellites, weather stations, sensors, and historical datasets.',
      highlights: [
        'Satellite & Sensor Aggregation',
        'AI Climate Analytics',
        'Apache License 2.0',
      ],
    },
    {
      title: 'Online-Attendance-Management-System',
      badge: 'PHP • Public',
      language: 'PHP',
      visibility: 'Public',
      updated: 'Updated Dec 27, 2024',
      repoUrl: 'https://github.com/TechSparrow05/Online-Attendance-Management-System',
      description:
        'Web-based student attendance tracking and management system built with PHP.',
      highlights: [
        'PHP Backend Management',
        'Attendance Records',
        'Apache License 2.0',
      ],
    },
  ] satisfies ProjectItem[],
  repoLogs: [
    {
      name: 'Mark-LVII',
      language: 'Python',
      visibility: 'Public',
      updated: 'Nov 11',
      description: 'Advanced computer-controlling AI model (forked from FatihMakes/Mark-LVIII).',
      url: 'https://github.com/TechSparrow05/Mark-LVII',
    },
    {
      name: 'Alumni-Information-System',
      language: 'Web',
      visibility: 'Private',
      updated: 'Oct 20',
      description: 'Alumni records and information management platform.',
    },
    {
      name: 'Brahma-Ai-Evo',
      language: 'Python',
      visibility: 'Public',
      updated: 'Oct 18',
      description: 'Autonomous desktop assistant that codes, tests, and invents new skills.',
      url: 'https://github.com/TechSparrow05/Brahma-Ai-Evo',
    },
    {
      name: 'Tanglish_Website',
      language: 'JavaScript',
      visibility: 'Private',
      updated: 'Sep 11',
      description: 'JavaScript web project.',
    },
    {
      name: 'ATC-FACTORY-WEB',
      language: 'TypeScript',
      visibility: 'Private',
      updated: 'Aug 8',
      description: 'TypeScript web application (Apache License 2.0).',
    },
    {
      name: 'ATC-Cyber-Intelligence',
      language: 'TypeScript',
      visibility: 'Private',
      updated: 'Aug 5',
      description: 'Cybersecurity intelligence dashboard in TypeScript.',
    },
    {
      name: 'ABI-TECH-TYPER-RANK',
      language: 'HTML',
      visibility: 'Public',
      updated: 'Jul 27, 2025',
      description: 'Typing practice web app for beginners.',
      url: 'https://github.com/TechSparrow05/ABI-TECH-TYPER-RANK',
    },
    {
      name: 'ABITECHCCMCQ',
      language: 'HTML',
      visibility: 'Public',
      updated: 'Jul 20, 2025',
      description: 'HTML MCQ practice source files.',
      url: 'https://github.com/TechSparrow05/ABITECHCCMCQ',
    },
  ] satisfies RepoLogItem[],
  beyondCode: [
    {
      category: 'Sports',
      items: ['Shuttlecock (inter-college match)', 'Football (district level match)'],
    },
    {
      category: 'Hobbies',
      items: ['Reading', 'Editing', 'PC Gaming', 'Listening to Music'],
    },
    {
      category: 'Languages',
      items: ['Tamil', 'English'],
    },
  ] satisfies BeyondCodeGroup[],
  navigation: [
    { id: 'hero', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'skills', label: 'Skills' },
    { id: 'journey', label: 'Journey' },
    { id: 'project', label: 'Projects' },
    { id: 'certificates', label: 'Certificates' },
    { id: 'beyond', label: 'Beyond Code' },
    { id: 'contact', label: 'Contact' },
  ],
};
