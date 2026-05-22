export const profile = {
  name: 'Manasvi Vongur',
  title: 'AI Engineer',
  subtitle: 'B.Tech Computer Science · KL University',
  location: 'Hyderabad, India',
  email: 'manasvireddy0609@gmail.com',
  phone: '+91 701 333 1481',
  github: 'https://github.com/sviii09',
  linkedin: 'https://www.linkedin.com/in/manasvi-vongur-530066296/',
  resumeUrl: '/resume_manasvi_vongur.pdf',
  summary:
    'Computer Science student with a 9.57 CGPA who researched at iHub IIIT-H at the intersection of AI and product development — computer vision, NLP, and user-focused intelligent systems.',
  scholarship: 'Legrand Empowering Women Scholarship',
};

export const stats = [
  { value: '9.57', label: 'CGPA' },
  { value: 'Legrand', label: 'Empowering Women Scholar' },
  { value: 'IEEE', label: 'Student Leader' },
];

export const navLinks = [
  { name: 'About', href: '#about' },
  { name: 'Work', href: '#current-work' },
  { name: 'Experience', href: '#experience' },
  { name: 'Projects', href: '#projects' },
  { name: 'Education', href: '#education' },
  { name: 'Contact', href: '#contact' },
];

export const skills = {
  languages: ['English', 'Telugu', 'Hindi', 'German'],
  technical: [
    'Python',
    'Java',
    'C',
    'MongoDB',
    'PostgreSQL',
    'SQL',
    'PyTorch',
    'OpenCV',
    'Power BI',
    'Mongosh',
  ],
  soft: [
    'Research Methodology',
    'Communication',
    'Problem Solving',
    'Critical Thinking',
    'Time Management',
  ],
};

export const currentWork = [
  {
    title: 'Cataract Detection & Progression',
    description:
      'Extending YOLO-based detection with CNN classifiers to track cataract stages and improve diagnostic accuracy.',
  },
  {
    title: 'AI Products & NLP',
    description:
      'Bilingual pipelines and LLM integrations for applications that balance model performance with user-centered design.',
  },
  {
    title: 'IEEE & Community',
    description:
      'Workshops, outreach, and technical initiatives as an IEEE student leader alongside mentorship and writing.',
  },
];

export const experiences = [
  {
    role: 'AI Developer Intern',
    org: 'Swecha Telangana',
    location: 'Hyderabad',
    period: 'Jul – Sep 2025',
    focus: 'Thodu — Telugu Language AI Assistant',
    points: [
      'Built an LLM-based assistant for summarization, translation, and AI image generation.',
      'Designed bilingual NLP pipelines preserving cultural nuance across Telugu and English.',
      'Integrated LLMs and diffusion models into a unified, scalable workflow.',
    ],
    tags: ['LLM', 'NLP', 'Product'],
  },
  {
    role: 'Research Intern',
    org: 'IHub, IIIT-H',
    location: 'Hyderabad',
    period: 'May – Aug 2025',
    focus: 'YOLO Computer Vision Research',
    points: [
      'Researched YOLO architecture optimization and real-time detection trade-offs.',
      'Fine-tuned YOLOv8 for improved accuracy and inference efficiency.',
      'Evaluated with mAP, F1-score, and latency for deployment scenarios.',
    ],
    tags: ['YOLO', 'CV', 'Research'],
  },
  {
    role: 'Student Ambassador',
    org: 'IEEEXtreme',
    location: 'Hyderabad',
    period: 'Jun – Oct 2025',
    focus: 'Campus Outreach',
    points: [
      'Promoted global coding competition awareness and registrations.',
      'Coordinated outreach and engagement campaigns across campus.',
    ],
    tags: ['Leadership', 'IEEE'],
  },
  {
    role: 'FMML Student',
    org: 'IHub, IIIT-H',
    location: 'Hyderabad',
    period: 'Sep 2024 – Apr 2025',
    focus: 'Machine Learning Program',
    points: [
      'Weekly in-person ML training with hands-on NLP and preprocessing.',
      'Built practical expertise in advanced ML techniques.',
    ],
    tags: ['ML', 'NLP'],
  },
];

export const projects = [
  {
    title: 'Thodu',
    subtitle: 'Telugu Language AI Assistant',
    period: 'Jul – Sep 2025',
    description:
      'LLM application for the Telugu-speaking community with summarization, bidirectional translation, and image generation.',
    tags: ['LLM', 'NLP', 'Telugu'],
    featured: true,
  },
  {
    title: 'Cataract Detection',
    subtitle: 'AI & ML for Medical Imaging',
    period: 'May – Aug 2025',
    description:
      'YOLO-based opacity detection with CNN classifiers (ResNet, EfficientNet) for progression tracking and early diagnosis.',
    tags: ['YOLO', 'Medical AI', 'CNN'],
    featured: true,
  },
  {
    title: 'TrackTern',
    subtitle: 'Internship Tracking Platform',
    period: 'Apr 2025',
    description:
      'Full-stack dashboard centralizing discovery, deadlines, and application status for undergraduate students.',
    tags: ['Full Stack', 'Web'],
    featured: false,
  },
  {
    title: 'Steganography',
    subtitle: 'Secure Data Hiding',
    period: 'Nov – Dec 2024',
    description:
      'LSB steganography with cryptographic principles for invisible, secure text embedding in images.',
    tags: ['Security', 'Crypto'],
    featured: false,
  },
];

export const education = [
  {
    degree: 'B.Tech Computer Science',
    school: 'KL University',
    period: 'Jul 2023 – Present',
    highlight: '9.57 CGPA',
    note: 'Legrand Empowering Women Scholarship awardee; active in research and IEEE leadership.',
  },
  {
    degree: 'High School',
    school: 'Narayana Junior College',
    period: 'Apr 2021 – Mar 2023',
    highlight: null,
    note: 'Strong foundation in Java, C, and problem-solving.',
  },
  {
    degree: 'Secondary (ICSE)',
    school: "St. Joseph's School",
    period: 'Jun 2011 – Mar 2021',
    highlight: '93.75%',
    note: 'ICSE Board Examinations.',
  },
];

export const leadership = [
  {
    title: 'Chairman, Computer Society',
    org: 'IEEE SB KLH',
    period: 'Jul 2023 – Present',
  },
  {
    title: 'Secretary',
    org: 'IEEE SB KLH',
    period: 'Jul 2023 – Present',
  },
  {
    title: 'Literature Club Head',
    org: 'KL University',
    period: '2023 – Present',
  },
  {
    title: 'Volunteer Tutor',
    org: 'STEM · Java · Sciences',
    period: 'Nov 2023 – Dec 2024',
  },
];

export const certifications = [
  'Fortinet Network Security',
  'GitHub Foundations',
  'MongoDB Associate Developer',
  'AWS Cloud Foundations',
  'Python & Java',
  'SQL Fundamentals',
  'Prompt Engineering',
];
