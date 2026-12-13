
// ============================================
// PORTFOLIO CONTENT DATA
// ============================================

export interface NavItem {
  label: string;
  href: string;
}

export type ProjectType = 'professional' | 'academic';

export interface Project {
  title: string;
  description: string;
  highlights: string[];
  techStack: string[];
  type: ProjectType;
  category?: string;
  company?: string;
  icon?: string;
  thumbnail?: string;
  appUrl?: string;
  repoUrl?: string;
  demoUrl?: string;
  demoUrl2?: string;
  performanceReviewUrl?: string;
}

export interface Skill {
  category: string;
  items: string[];
}

export interface Internship {
  title: string;
  company: string;
  period: string;
  location: string;
  status?: 'active' | 'completed';
  highlights: string[];
  tags: string[];
}

export interface Experience {
  title: string;
  organization: string;
  period: string;
  highlights: string[];
}

export interface Education {
  institution: string;
  degree: string;
  specialisation?: string;
  period: string;
  cgpa: string;
  classification?: string;
  achievements?: string[];
  coursework?: string;
}

export interface Certificate {
  title: string;
  issuer: string;
  year: string;
  url: string;
  skills: string[];
}

export interface SocialLink {
  platform: string;
  url: string;
  icon: string;
}

// ============================================
// NAVIGATION
// ============================================
export const navItems: NavItem[] = [
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Education', href: '#education' },
  { label: 'Activities', href: '#leadership' },
  { label: 'Certificates', href: '#certificates' },
  { label: 'Languages', href: '#languages' },
  { label: 'Contact', href: '#contact' },
];

// ============================================
// HERO SECTION
// ============================================
export const heroData = {
  name: 'Habiba Hassan',
  title: 'Applied AI Engineer',
  roles: [
    'Applied AI Engineer',
    'Generative AI & LLM Development',
    'Computer Vision & Edge AI',
    'Full-Stack AI Development',
  ],
  location: 'Malaysia',
  pitch:
    'Building end-to-end intelligent systems across generative AI, industrial computer vision, edge AI and full-stack AI development.',
  profileImage: '/Portfolio/profile.jfif',
  email: 'itshabibahassan@gmail.com',
  github: 'https://github.com/ihabiba',
  linkedin: 'https://linkedin.com/in/ihabiba',
};

// ============================================
// ABOUT SECTION
// ============================================
export const aboutData = {
  paragraphs: [
    "I'm an <strong>Applied AI Engineer</strong> with hands-on experience building end-to-end AI systems across industrial and enterprise applications.",
    "My experience spans <strong>industrial computer vision</strong>, machine vision and <strong>edge AI deployment</strong>, alongside <strong>full-stack AI development</strong> involving <strong>generative AI, LLMs, retrieval-augmented generation (RAG)</strong>, <strong>intelligent document processing</strong> and automated business workflows.",
    "I work across the <strong>AI development lifecycle</strong>, from problem definition and system design to implementation, integration, evaluation and deployment. I'm particularly interested in building intelligent systems that go beyond experimentation, integrate into real-world environments and solve practical problems.",
    "I hold a <strong>First Class Honours</strong> degree in Computer Science, specialising in Data Science, which complements my practical engineering experience with a strong foundation in machine learning, artificial intelligence and software development.",
  ],
};

// ============================================
// INTERNSHIPS (Professional Experience)
// ============================================
export const internships: Internship[] = [
  {
    title: 'AI Analytics & Development Intern',
    company: 'NextGen SPARK Sdn Bhd',
    period: 'April 2026 – Present',
    location: 'Kuala Lumpur, Malaysia · Hybrid',
    status: 'active',
    highlights: [
      'Developing end-to-end AI-powered enterprise applications involving generative AI, LLMs, RAG and intelligent document processing',
      'Building multi-tenant platforms, analytics dashboards and automated business workflows',
      'Implementing backend APIs, database integrations, retrieval pipelines and responsive frontend interfaces',
      'Contributing to system architecture, integration, testing and application deployment',
    ],
    tags: ['Python', 'FastAPI', 'React', 'TypeScript', 'Supabase', 'PostgreSQL', 'LLMs', 'RAG', 'REST APIs', 'Vector Search', 'Docker'],
  },
  {
    title: 'Assistant Machine Vision Engineer',
    company: 'IRnow Sdn Bhd',
    period: 'April 2026 – October 2026',
    location: 'Selangor, Malaysia · On-site',
    status: 'completed',
    highlights: [
      'Contributed to more than 20 industrial machine vision and applied AI projects across multiple manufacturing sectors',
      'Conducted optical evaluation, imaging feasibility studies, hardware configuration, image acquisition and dataset development',
      'Developed and evaluated automated visual inspection solutions using object detection, instance segmentation, image classification, classical computer vision and hybrid approaches',
      'Deployed trained AI models on NVIDIA Jetson edge devices and conducted live inference with industrial camera systems',
      'Conducted system validation, troubleshooting, technical reporting and project handovers',
    ],
    tags: ['Python', 'OpenCV', 'PyTorch', 'Computer Vision', 'Deep Learning', 'NVIDIA Jetson', 'Edge AI', 'Roboflow', 'Industrial Automation'],
  },
];

// ============================================
// PROJECTS
// ============================================
export const projects: Project[] = [
  // --------------------------------------------
  // Professional & Enterprise Projects
  // --------------------------------------------
  {
    title: 'Tendering Intelligence',
    company: 'NextGen SPARK',
    category: 'Enterprise AI / SaaS',
    type: 'professional',
    icon: 'briefcase',
    description:
      'An AI-powered multi-tenant SaaS platform designed to help procurement and bidding teams analyse tender documents, assess compliance and make informed bid/no-bid decisions.',
    highlights: [
      'Intelligent tender document processing and automated requirement extraction',
      'RAG-powered retrieval from organisational document libraries',
      'AI-assisted compliance assessment and bid/no-bid decision support',
      'Multi-tenant architecture with role-based access and organisation-level document management',
    ],
    techStack: ['Python', 'FastAPI', 'React', 'Supabase', 'PostgreSQL', 'LLMs', 'RAG', 'Vector Search'],
    appUrl: 'https://tendering-intelligence.nextgenspark.solutions/',
  },
  {
    title: 'Investigative Intelligence (ADI)',
    company: 'NextGen SPARK',
    category: 'Enterprise AI / Intelligent Document Processing',
    type: 'professional',
    icon: 'search',
    description:
      'An AI-powered investigation and document intelligence platform designed to support evidence-based analysis, information retrieval and investigative workflows.',
    highlights: [
      'Intelligent document extraction and processing',
      'RAG-based information retrieval and contextual analysis',
      'Citation-based AI responses supporting evidence traceability',
      'Integrated frontend, backend and document processing workflows',
    ],
    techStack: ['Python', 'FastAPI', 'React', 'Supabase', 'PostgreSQL', 'LandingAI', 'LLMs', 'RAG'],
    appUrl: 'https://investigative-intelligence.nextgenspark.solutions/',
  },
  {
    title: 'Earth Intelligence Dashboard',
    company: 'NextGen SPARK',
    category: 'Geospatial Intelligence / Environmental Analytics',
    type: 'professional',
    icon: 'globe',
    description:
      'An interactive geospatial intelligence platform that integrates satellite-derived environmental data with analytical dashboards for monitoring and data-driven insights.',
    highlights: [
      'Satellite data integration and environmental indicator analysis',
      'Interactive geospatial maps and visualisation',
      'Historical trend analysis and environmental monitoring',
      'Integration of geospatial processing and interactive dashboard technologies',
    ],
    techStack: ['Python', 'Streamlit', 'Google Earth Engine', 'Supabase', 'Geospatial Analytics', 'Data Visualisation'],
    appUrl: 'https://earth-intelligence-dashboard.streamlit.app/',
  },
  {
    title: 'Industrial Machine Vision & Applied AI',
    company: 'IRnow Sdn Bhd',
    category: 'Industrial AI / Computer Vision / Industry 4.0',
    type: 'professional',
    icon: 'factory',
    description:
      'A portfolio of more than 20 industrial machine vision and applied AI projects supporting automated visual inspection, quality assurance and manufacturing automation across diverse industries including healthcare and pharmaceutical manufacturing, food packaging and labelling, electronics and electrical components, rubber and latex manufacturing, textile and fabric manufacturing, glass and metal component inspection, and industrial quality control and automation.',
    highlights: [
      'Optical evaluation, industrial camera configuration, lens selection and lighting optimisation',
      'Automated defect detection, surface inspection and dimensional measurement',
      'Classical computer vision, deep learning and hybrid inspection approaches',
      'Dataset development, model training, evaluation and validation',
      'NVIDIA Jetson edge AI deployment and live industrial camera testing',
      'Technical feasibility reporting and project handover',
    ],
    techStack: ['Python', 'OpenCV', 'PyTorch', 'Deep Learning', 'NVIDIA Jetson', 'Roboflow', 'Machine Vision', 'Edge AI'],
    performanceReviewUrl: '/Portfolio/Habiba_Hassan_Recommendation_IRnow.pdf',
  },

  // --------------------------------------------
  // Academic & Independent Projects
  // --------------------------------------------
  {
    title: 'AIU Smart Feedback System',
    category: 'Applied NLP + LLM Integration',
    type: 'academic',
    icon: 'message-square',
    description:
      'An AI-powered full-stack academic feedback platform that transforms large-scale qualitative feedback into structured, actionable insights.',
    highlights: [
      'Designed and implemented a Django + React + PostgreSQL system following full software engineering lifecycle principles',
      'Integrated NLP pipelines and LLM APIs for sentiment analysis, topic extraction, summarization, and content moderation',
      'Built role-based dashboards for students, lecturers, deans, and administrators',
    ],
    techStack: ['Python', 'Django', 'React', 'PostgreSQL', 'NLP', 'Hugging Face Transformers', 'LLM APIs'],
    repoUrl: '',
  },
  {
    title: 'Writer Identification using Deep Learning',
    category: 'CNN from Scratch',
    type: 'academic',
    icon: 'pen-tool',
    description:
      'A geometry-preserving deep learning system for offline handwritten writer identification trained entirely from scratch under strict constraints.',
    highlights: [
      'Designed a patch-based CNN architecture (5 convolutional blocks) trained without pretrained models',
      'Engineered geometry-preserving preprocessing pipeline using OpenCV (Otsu binarization, projection-based line detection)',
      'Achieved 87.14% Top-1 accuracy and 0.99 Macro AUC despite extreme data scarcity (one page per writer)',
    ],
    techStack: ['Python', 'TensorFlow', 'Keras', 'OpenCV', 'NumPy', 'scikit-learn'],
    repoUrl: 'https://github.com/ihabiba/writer-identification-deep-learning',
  },
  {
    title: 'Breast Cancer Diagnosis with Explainable AI',
    category: 'Interpretable Machine Learning',
    type: 'academic',
    icon: 'activity',
    description:
      'An interpretable ML classification system combining predictive accuracy with transparent decision explanations.',
    highlights: [
      'Trained a Random Forest classifier achieving 99%+ accuracy on the Wisconsin dataset',
      'Integrated SHAP and LIME for instance-level model interpretability',
      'Deployed an interactive Streamlit application; contributed to a research paper currently under journal review',
    ],
    techStack: ['Python', 'Scikit-learn', 'SHAP', 'LIME', 'Streamlit'],
    repoUrl: 'https://github.com/ihabiba/breast-cancer-xai',
    demoUrl: 'https://breast-cancer-xai-32lzdet2wbbtthdayahi6t.streamlit.app/',
  },
  {
    title: 'Golden Knot – Multi-Vendor E-Commerce Marketplace',
    category: 'Full-Stack Development',
    type: 'academic',
    icon: 'shopping-bag',
    description:
      'A full-stack marketplace connecting Afghan women weavers with global buyers, featuring multi-role access, product approval workflows, and end-to-end commerce operations.',
    highlights: [
      'Built multi-role system (customer, seller, admin) with product approval workflow, seller onboarding, and payout management',
      'Implemented shopping cart, checkout, order tracking, wishlists, promo codes, and customer reviews',
      'Deployed with Django REST Framework + React 19 + TypeScript, PostgreSQL on Supabase, images via Cloudinary',
    ],
    techStack: ['React', 'TypeScript', 'Django', 'PostgreSQL', 'Supabase', 'Cloudinary', 'REST API', 'Tailwind CSS'],
    repoUrl: 'https://github.com/ihabiba/golden-knot',
  },
  {
    title: 'Customer Analytics Suite',
    category: 'End-to-End ML System',
    type: 'academic',
    icon: 'bar-chart',
    description:
      'A business-oriented analytics system integrating churn prediction and customer segmentation with deployable dashboards.',
    highlights: [
      'Built supervised churn prediction models with full preprocessing and evaluation pipelines',
      'Performed PCA-based dimensionality reduction and K-Means segmentation analysis',
      'Deployed two interactive Streamlit dashboards for business-facing insights',
    ],
    techStack: ['Python', 'Pandas', 'Scikit-learn', 'SHAP', 'Matplotlib', 'Seaborn', 'Streamlit'],
    repoUrl: 'https://github.com/ihabiba/ML-customer-analysis',
    demoUrl: 'https://ml-customer-analysis-uadd9gemwynm44izglfeax.streamlit.app/',
    demoUrl2: 'https://ml-customer-analysis-abrzs4mxobfcc8cccz9orb.streamlit.app/',
  },
  {
    title: 'Data Mining for Personalized Online Learning',
    category: 'Applied Data Mining',
    type: 'academic',
    icon: 'book-open',
    description:
      'A multi-method data mining system analyzing behavioral patterns, recommendations, and predictive signals in online learning environments.',
    highlights: [
      'Implemented Market Basket Analysis (Apriori) to extract association rules',
      'Built content-based and collaborative filtering recommendation engines',
      'Applied anomaly detection and time-series forecasting for performance trend analysis',
    ],
    techStack: ['Python', 'Pandas', 'Scikit-learn', 'XGBoost', 'TensorFlow', 'MLxtend', 'Statsmodels'],
    repoUrl: 'https://github.com/ihabiba/applied-data-mining-systems',
  },
];

// ============================================
// SKILLS
// ============================================
export const skills: Skill[] = [
  {
    category: 'AI & Machine Learning',
    items: [
      'Generative AI & LLM Integration',
      'Retrieval-Augmented Generation (RAG)',
      'Embeddings & Vector Search',
      'Intelligent Document Processing',
      'Prompt Engineering',
      'Industrial Machine Vision',
      'Edge AI Deployment (NVIDIA Jetson)',
      'Classical & Deep Learning Computer Vision',
      'Deep Learning & Transfer Learning (PyTorch, TensorFlow, Keras)',
      'NLP & Transformers',
      'Machine Learning (Scikit-learn)',
      'Explainable AI (SHAP, LIME)',
    ],
  },
  {
    category: 'Backend & API Development',
    items: [
      'FastAPI, Django & Django REST Framework',
      'Flask',
      'REST API Development & Integration',
      'Multi-Tenant Application Development',
      'Role-Based Access Control',
      'Authentication & Authorization',
      'PostgreSQL / MySQL Integration',
    ],
  },
  {
    category: 'Frontend Development',
    items: [
      'React (JavaScript / TypeScript)',
      'HTML5, CSS3, Tailwind CSS',
      'Bootstrap',
      'Streamlit',
    ],
  },
  {
    category: 'Data Engineering & Analytics',
    items: [
      'Pandas, NumPy, R',
      'Data Processing & Retrieval Pipelines',
      'Geospatial Analytics',
      'Google Earth Engine',
      'EDA & Feature Engineering',
      'Data Visualization (Matplotlib, Seaborn, Tableau)',
      'SQL Querying & Optimization',
      'ETL Concepts & Structured Data Modeling',
    ],
  },
  {
    category: 'Databases & Cloud',
    items: [
      'PostgreSQL, MySQL, SQLite',
      'Supabase',
      'Google Cloud Platform (GCP)',
      'AWS (ML Foundations, NLP, Generative AI)',
    ],
  },
  {
    category: 'Tools & Platforms',
    items: [
      'Git & GitHub',
      'Docker',
      'GitHub Actions (CI/CD)',
      'GitHub Container Registry',
      'LandingAI',
      'Roboflow',
      'Industrial Image Acquisition',
      'Optical & Camera Configuration',
      'Jupyter Notebook / Google Colab',
      'Postman / Thunder Client',
      'Agile / SDLC',
    ],
  },
  {
    category: 'IoT & Embedded Systems',
    items: [
      'Arduino, ESP32',
      'MQTT Protocol',
      'HTTP Integration',
      'Wokwi Simulation',
      'Cloud Integration & Dashboard Development',
    ],
  },
];


// ============================================
// LEADERSHIP & EXTRACURRICULARS
// ============================================
export const experiences: Experience[] = [
  {
    title: 'Vice President',
    organization: 'Somali Students Community, AIU',
    period: 'May 2025 – May 2026',
    highlights: [
      'Co-led community operations and organized major cultural and academic events to support Somali students and enhance campus engagement',
    ],
  },
  {
    title: 'Head of Education Department',
    organization: 'AFSA Association, AIU',
    period: 'Jan 2025 – Dec 2025',
    highlights: [
      'Designed and coordinated academic initiatives including workshops, debates, and IELTS programs improving learning outcomes for African students',
    ],
  },
  {
    title: 'Peer Counselor - Academic Exco',
    organization: 'PEERS Club, AIU',
    period: 'May 2025 – May 2026',
    highlights: [
      'Supported student well-being through peer counseling and delivered campus activities aimed at improving mental health and student life experience',
    ],
  },
  {
    title: 'Frontend Development Intern',
    organization: 'CodeAlpha',
    period: 'Dec 2024 – Jan 2025',
    highlights: [
      'Built four frontend applications (gallery, music player, calculator, portfolio) using HTML, CSS, and JavaScript while completing all tasks ahead of schedule',
    ],
  },
  {
    title: 'English Language Support Facilitator',
    organization: 'Albukhary International University',
    period: 'Oct 2023 – Nov 2023',
    highlights: [
      'Facilitated group activities and learning sessions for pre-university students to strengthen English readiness for their first academic semester',
    ],
  },
];


// ============================================
// EDUCATION
// ============================================
export const education: Education = {
  institution: 'Albukhary International University (AIU)',
  degree: 'Bachelor in Computer Science (Honours)',
  specialisation: 'Data Science',
  period: 'November 2023 – November 2026',
  cgpa: '3.85 / 4.00',
  classification: 'First Class Honours',
  achievements: [
    'First Class Honours',
    "Dean's List recipient throughout all academic semesters",
    'Full undergraduate scholarship recipient',
    'Top Research Paper Award – SCI Symposium 2025',
  ],
  coursework:
    'Software Engineering, Data Structures & Algorithms, Object Oriented Programming, Database Systems, Cloud Computing, Machine Learning, Deep Learning, NLP, Data Mining and Analytics, Artificial Intelligence, Probability & Statistics, Discrete Mathematics, Internet of Things (IoT)',
};


// ============================================
// CERTIFICATES
// ============================================
export const certificates: Certificate[] = [
  {
    title: 'AWS Academy Graduate – Machine Learning for Natural Language Processing',
    issuer: 'Amazon Web Services (AWS)',
    year: '2026',
    url: 'https://www.credly.com/badges/f12b8758-383a-4ee1-bb6e-0e8c48238b4b/print',
    skills: ['Natural Language Processing', 'Machine Learning', 'AWS Cloud', 'ML Solution Design']
  },
  {
    title: 'AWS Academy Graduate – Machine Learning Foundations',
    issuer: 'Amazon Web Services (AWS)',
    year: '2026',
    url: 'https://www.credly.com/badges/17d1d23a-52fe-4892-ad98-684fd004b36b/print',
    skills: ['Machine Learning Foundations', 'Artificial Intelligence', 'AWS Cloud Computing', 'ML Concepts']
  },
  {
    title: 'AWS Academy: Generative AI Foundations',
    issuer: 'AWS Academy',
    year: '2025',
    url: 'https://www.credly.com/badges/f1a56a83-9af5-4265-ab90-d0391c0d0b8e',
    skills: ['Generative AI', 'AWS Cloud', 'Prompt Engineering']
  },
  {
    title: 'Google Cloud Computing Foundations',
    issuer: 'Google',
    year: '2025',
    url: 'https://www.credly.com/badges/4de6f2e5-b579-446b-834d-a0af122192cf',
    skills: ['Cloud Computing', 'GCP', 'Network Security']
  },
  {
    title: 'Python Pro Bootcamp: 100 Days of Code',
    issuer: 'Udemy',
    year: '2025',
    url: 'https://www.udemy.com/certificate/UC-72ed6f02-8f75-47ae-9fdd-bee5858bb860/',
    skills: ['Python', 'OOP', 'Flask', 'Pandas']
  },
  {
    title: 'Career Essentials in Data Analysis',
    issuer: 'Microsoft & LinkedIn',
    year: '2025',
    url: 'https://www.linkedin.com/learning/certificates/9207ff1689bdf43e521659375846b6a1322f41779d41893247f3a1119d249548',
    skills: ['Data Analysis', 'Visualization', 'Power BI']
  },
  {
    title: 'Django REST Bootcamp',
    issuer: 'AIU School of Computing',
    year: '2025',
    url: '/Portfolio/certificates/Django%20REST%20Bootcamp%20CERTIFICATES(Signed)-18.pdf',
    skills: ['Django', 'REST APIs', 'Backend Dev']
  },
  {
    title: 'Applied Data Science with Python',
    issuer: 'Simplilearn',
    year: '2025',
    url: 'https://simpli-web.app.link/e/4CLZs7kcPSb',
    skills: ['Data Science', 'Statistics', 'Matplotlib']
  },
];


// ============================================
// LANGUAGES
// ============================================
export interface Language {
  name: string;
  proficiency: string;
}

export const languages: Language[] = [
  { name: 'Arabic', proficiency: 'Native' },
  { name: 'Somali', proficiency: 'Native' },
  { name: 'English', proficiency: 'Fluent' },
  { name: 'Turkish', proficiency: 'Advanced' },
];


// ============================================
// CONTACT
// ============================================
export const contactData = {
  email: 'itshabibahassan@gmail.com',
  phone: '+601156600820',
  linkedin: 'https://linkedin.com/in/ihabiba',
  github: 'https://github.com/ihabiba',
};


// ============================================
// FOOTER
// ============================================
export const footerData = {
  copyright: `© ${new Date().getFullYear()} Habiba Hassan. All rights reserved.`,
  socialLinks: [
    { platform: 'GitHub', url: 'https://github.com/ihabiba' },
    { platform: 'LinkedIn', url: 'https://linkedin.com/in/ihabiba' },
    { platform: 'Email', url: 'mailto:itshabibahassan@gmail.com' },
  ],
};
