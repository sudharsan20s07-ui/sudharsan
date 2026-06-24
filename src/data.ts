import { Project, Certification, Achievement } from './types';

export const portfolioOwner = {
  name: 'Sudharsan R',
  role: 'AI & Data Science Student',
  subTitle: 'Aspiring AI Engineer | Future Data Scientist',
  location: 'Salem, Tamil Nadu, India',
  phone: '+91 9123596053',
  email: 'sudharsan.ad24@avsenggcollege.ac.in',
  linkedin: 'https://www.linkedin.com/in/sudharsan-r-723497328',
  tagline: 'Transforming Data into Intelligent Solutions',
  bio: 'I am a B.Tech Artificial Intelligence and Data Science student at AVS Engineering College. I am passionate about Artificial Intelligence, Data Science, and Software Development. I continuously enhance my skills through coding practice and technology exploration while building a strong foundation for a successful career in AI and Data Science.'
};

export const educationData = [
  {
    college: 'AVS Engineering College',
    degree: 'B.Tech Artificial Intelligence & Data Science',
    duration: '2024 – 2028',
    location: 'Salem, Tamil Nadu',
    details: 'Acquiring deep foundational skills in computer science, machine learning algorithms, database management systems, Python computing, and data visualization techniques.'
  }
];

export const skillsData = {
  programming: [
    { name: 'C Programming', level: 85, icon: 'FileCode2' },
    { name: 'Python Programming', level: 90, icon: 'Binary' }
  ],
  technical: [
    { name: 'Artificial Intelligence Fundamentals', level: 80, icon: 'BrainCircuit' },
    { name: 'Data Science Fundamentals', level: 75, icon: 'Database' },
    { name: 'Problem Solving', level: 85, icon: 'Lightbulb' },
    { name: 'Python Programming', level: 90, icon: 'Code2' }
  ],
  tools: [
    { name: 'VS Code', level: 95, icon: 'AppWindow' },
    { name: 'Canva', level: 85, icon: 'Palette' }
  ]
};

export const projectsData: Project[] = [
  {
    id: 'project-1',
    title: 'AI Student Grade Predictor',
    category: 'ai',
    description: 'An intelligent model that analyzes historical student engagement data, attendance, and assessment grades to predict final course performance with high precision.',
    image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=600&auto=format&fit=crop',
    tags: ['Python', 'Machine Learning', 'Data Analysis', 'Scikit-Learn'],
    githubUrl: 'https://github.com/sudharsan-ai/student-grade-predictor',
    features: [
      'Interactive Streamlit web application interface',
      'Feature engineering on study behavior and attendance records',
      'Accuracy analysis across multiple ML regression models',
      'Generates automated prescriptive recommendations for struggling students'
    ]
  },
  {
    id: 'project-2',
    title: 'Salem Traffic Pattern Analytics',
    category: 'ds',
    description: 'A data science project conducting temporal and spatial analytics on regional traffic datasets in Salem, highlighting major bottlenecks and peak-hour density charts.',
    image: 'https://images.unsplash.com/photo-1543269865-cbf427effbad?q=80&w=600&auto=format&fit=crop',
    tags: ['Python', 'Pandas', 'Matplotlib', 'Seaborn', 'Folium'],
    githubUrl: 'https://github.com/sudharsan-ai/salem-traffic-analytics',
    features: [
      'Cleaned and parsed multi-source historical traffic records',
      'Geospatial heat-map rendering of major traffic hubs',
      'Time-series forecasting models for peak traffic hours',
      'Interactive dashboard visualizing congestion statistics'
    ]
  },
  {
    id: 'project-3',
    title: 'Automated Crop Advisory System',
    category: 'python',
    description: 'A practical decision-making tool built in Python that suggests the optimal crop to cultivate based on local environmental and soil parameters.',
    image: 'https://images.unsplash.com/photo-1530595467537-0b5996c41f2d?q=80&w=600&auto=format&fit=crop',
    tags: ['Python', 'Tkinter', 'CSV Data', 'Algorithm Design'],
    githubUrl: 'https://github.com/sudharsan-ai/crop-advisory-system',
    features: [
      'Clean and responsive graphical user interface using Tkinter',
      'Dynamic rule-based recommendation engine for South Indian soil conditions',
      'Maintains localized databases of optimal nutrient requirements (N, P, K, pH)',
      'Exports advisory reports as structured CSV summaries'
    ]
  }
];

export const certificationsData: Certification[] = [
  {
    id: 'cert-1',
    title: 'Python for Data Science & AI',
    issuer: 'Coursera / IBM (Planned / In Progress)',
    date: 'Expected July 2026',
    skillsLearned: ['Python Libraries', 'Data Cleaning', 'Data Structures', 'Statistical Inference']
  },
  {
    id: 'cert-2',
    title: 'Google Data Analytics Professional Certificate',
    issuer: 'Google Career Certificates (Future Update Target)',
    date: 'Planned Q4 2026',
    skillsLearned: ['Spreadsheets', 'SQL Queries', 'Data Visualisation', 'R Programming']
  },
  {
    id: 'cert-3',
    title: 'Machine Learning Specialization',
    issuer: 'DeepLearning.AI (Future Update Target)',
    date: 'Planned Q1 2027',
    skillsLearned: ['Supervised Learning', 'Neural Networks', 'Feature Engineering', 'Model Optimization']
  }
];

export const achievementsData: Achievement[] = [
  {
    id: 'ach-1',
    title: 'Generative AI Tech Workshop',
    event: 'National Level Technical Workshop',
    organizer: 'AVS Engineering College',
    date: 'March 2025',
    description: 'Acquired hands-on experience in Prompt Engineering, Large Language Model application building, and fine-tuning configurations during an intensive expert-led technical series.',
    awardType: 'participation'
  },
  {
    id: 'ach-2',
    title: 'AVS Coding Hackathon',
    event: 'Intra-College Code Blitz',
    organizer: 'Department of AI & DS',
    date: 'October 2025',
    description: 'Competed with peer teams to design and code a solution for predicting regional healthcare patterns, utilizing advanced Python dictionaries and problem-solving structures.',
    awardType: 'runner-up'
  },
  {
    id: 'ach-3',
    title: 'Technical Symposium: Paper Presentation',
    event: 'SciTech 2026 Symposium',
    organizer: 'AVS Engineering College',
    date: 'February 2026',
    description: 'Authored and presented a technical slide deck on "The Role of Artificial Intelligence in Precision Agriculture", showcasing automated soil health analytics frameworks.',
    awardType: 'first'
  }
];

export const languagesData = [
  { name: 'Tamil', level: 100, label: 'Native / Mother Tongue' },
  { name: 'English', level: 85, label: 'Professional Working Proficiency' }
];

export const interestsData = [
  { name: 'Coding & Algorithmic Problem Solving', icon: 'Terminal' },
  { name: 'Artificial Intelligence & Neural Nets', icon: 'Brain' },
  { name: 'Data Science & Feature Engineering', icon: 'Database' },
  { name: 'Learning New Technologies & Frameworks', icon: 'Sparkles' }
];
