export const siteConfig = {
  name: 'Sat Panha',
  title: 'Software Developer | Full-Stack Development & Applied Data Science',
  tagline: 'Building practical software for real-world workflows',
  description: 'Sat Panha is a Software Engineering student at CADT focused on full-stack development, backend systems, information retrieval, and applied data science.',
  email: 'satpanha618@gmail.com',
  github: 'https://github.com/satpanha',
  linkedin: 'https://www.linkedin.com/in/sat-panha/',
  location: 'Phnom Penh, Cambodia',
};

export const educationContent = {
  degree: 'Bachelor of Science in Computer Science',
  specialization: 'Software Engineering specialization',
  institution: 'Cambodia Academy of Digital Technology (CADT)',
  period: 'Feb 2024 – Present',
  expected: 'Expected graduation: 2027',
};

export const skillsContent = {
  featured: ['Full-Stack Development', 'REST APIs', 'Database Design', 'CI/CD', 'Information Retrieval'],
  categories: [
    {
      name: 'Programming Languages',
      skills: ['TypeScript', 'JavaScript', 'Python', 'SQL', 'Dart', 'Java'],
    },
    {
      name: 'Frontend & Mobile',
      skills: ['React', 'Next.js', 'Tailwind CSS', 'Flutter'],
    },
    {
      name: 'Backend & APIs',
      skills: ['Node.js', 'NestJS', 'FastAPI', 'REST APIs', 'Authentication', 'RBAC'],
    },
    {
      name: 'Data & Applied AI',
      skills: ['Machine Learning', 'Information Retrieval', 'BM25', 'OCR', 'Khmer Text Processing', 'Computer Vision', 'YOLOv5', 'YOLOv8'],
    },
    {
      name: 'Databases',
      skills: ['PostgreSQL', 'Redis', 'MongoDB', 'MySQL', 'SQLite'],
    },
    {
      name: 'DevOps & Quality',
      skills: ['Git', 'GitHub Actions', 'Docker', 'Docker Compose', 'Linux', 'Postman', 'API Testing', 'Integration Testing'],
    },
    {
      name: 'Product & Delivery',
      skills: ['Requirements Analysis', 'Agile Methodologies', 'Debugging', 'Project Coordination', 'Technical Documentation'],
    },
  ],
};

export const experienceContent = {
  jobs: [
    {
      id: 'cambodiasoft',
      title: 'Software Developer Intern',
      company: 'CAMBODIASOFT',
      period: '21 Apr – 31 Aug 2026',
      type: 'Professional internship',
      description: 'Contributed to a multi-tenant CRM web application using React, TypeScript, NestJS, and PostgreSQL across a six-sprint Agile delivery cycle.',
      highlights: [
        'Analyzed stakeholder requirements and CRM workflows, translating business needs into technical specifications and development tasks.',
        'Developed and integrated features for customer management, sales pipelines, products, price books, and quotations.',
        'Worked with relational database schemas, REST APIs, authentication, and role-based access control (RBAC).',
        'Performed API, integration, and functional testing; debugged issues and supported Docker-based validation and the first internal release.',
      ],
      stack: ['React', 'TypeScript', 'NestJS', 'PostgreSQL', 'Redis', 'Docker Compose', 'GitHub Actions'],
    },
    {
      id: 'jakrah',
      title: 'Part-time Project Coordinator',
      company: 'Jakrah Studio · Marketing Agency',
      period: 'Part-time',
      type: 'Project coordination',
      description: 'Coordinated project tasks while developing Smart Locker Cambodia, an early-stage public storage-service concept.',
    },
  ],
};

export const volunteerContent = {
  roles: [
    {
      id: 'cadt-sa',
      title: 'Head of Project & Event Department',
      organization: 'CADT Student Association',
      years: 'May – Oct 2025',
      description: 'Led planning and coordination for student projects and campus activities, including schedules, stakeholder communication, participant registration, and on-site delivery.',
    },
    {
      id: 'tvet',
      title: 'Team Lead – Booth Management',
      organization: 'TVET 2025',
      years: 'Apr – Jun 2025',
      description: 'Coordinated booth staff, setup, organizer communication, visitor engagement, and participant support.',
    },
    {
      id: 'celebrating-cambodia',
      title: 'Flash Mob Coordinator',
      organization: 'Celebrating Cambodia 2024',
      years: 'Nov – Dec 2024',
      description: 'Coordinated logistics, schedules, choreography, and rehearsals for more than 50 participants across multiple teams.',
    },
    {
      id: 'ict-camp',
      title: 'Facilities & Speaker Coordinator',
      organization: 'Cambodia ICT Camp 2024',
      years: 'Dec 2024',
      description: 'Supported speaker coordination, session scheduling, technical setup, participant communication, and on-site operations.',
    },
    {
      id: 'code-c',
      title: 'Digital Marketing Volunteer',
      organization: 'Code-C Conference',
      years: 'Jun – Jul 2024',
      description: 'Created social media content, handled public inquiries, and collaborated with the team on digital outreach.',
    },
  ],
};

export const projectsContent = {
  projects: [
    {
      id: 'traffic-yolo',
      title: 'AI Traffic Detection & Adaptive Control',
      category: 'Computer vision · Team project',
      period: 'Nov 2026 – Present',
      status: 'In progress',
      description: 'A traffic-monitoring prototype using the UA-DETRAC dataset, YOLO vehicle detection, and adaptive signal logic for a four-way intersection.',
      highlights: [
        'Prepared vehicle data by converting UA-DETRAC XML annotations into YOLO format and organizing train, validation, and test splits.',
        'Compared YOLOv5 and YOLOv8 detection workflows and developed a four-camera prototype with vehicle counting and adaptive green-light timing.',
      ],
      stack: ['Python', 'YOLOv5', 'YOLOv8', 'OpenCV', 'PyTorch', 'PySide6'],
      image: 'https://res.cloudinary.com/dgnugtetz/image/upload/v1774466303/bdf97080-3b16-4ebf-9dd7-1bc2f58fd52a.png',
      imageAlt: 'Four-camera traffic monitoring and vehicle detection dashboard',
      visualClass: 'project-visual--traffic',
      visualLabel: 'YOLO',
      githubLink: 'https://github.com/CPF-CADT/object-detection-for-traffic-using-yolo',
    },
    {
      id: 'legalrag',
      title: 'LegalRAG – Cambodian Legal Information Retrieval',
      category: 'Information retrieval · Research prototype',
      period: 'Oct 2026 – Present',
      status: 'BM25 baseline',
      description: 'A Khmer-first legal search project focused on making Cambodian laws easier to find through structured document processing and source-grounded retrieval.',
      highlights: [
        'Built an OCR text-processing workflow with Khmer normalization, metadata restoration, and article-level indexing.',
        'Implemented a BM25 retrieval baseline; dense and hybrid retrieval and question answering remain planned work.',
      ],
      stack: ['Python', 'BM25', 'OCR', 'Khmer NLP', 'Information Retrieval'],
      visualClass: 'project-visual--legal',
      visualLabel: 'LR',
    },
    {
      id: 'domrov-cicd',
      title: 'DOMROV LMS – CI/CD & Container Publishing',
      category: 'DevOps · Academic team project',
      period: 'Oct – Dec 2026',
      status: 'Pipeline implementation',
      description: 'Engineering delivery work for a learning management system, focused on repeatable testing, container publishing, and deployment validation.',
      highlights: [
        'Created GitHub Actions workflows for automated tests, service builds, and Docker image publishing across backend services.',
        'Prepared Docker Compose deployment checks with database migrations, service health checks, and smoke tests.',
      ],
      stack: ['GitHub Actions', 'Docker', 'Docker Compose', 'CI/CD', 'PostgreSQL'],
      visualClass: 'project-visual--domrov',
      visualLabel: 'DL',
      githubLink: 'https://github.com/satpanha/domrov-lms-automation',
    },
    {
      id: 'odoo-rupp',
      title: 'Odoo × RUPP Pitch Cup 2026',
      category: 'ERP workflows · Competition team project',
      period: 'Nov 2026',
      status: 'Team of 3',
      description: 'Worked on a retail operations case for Kampot Harvest Co., connecting business requirements with purchasing, inventory, and point-of-sale workflows in Odoo.',
      highlights: [
        'Explored vendor pricing, FEFO stock handling, and min-max replenishment to address inventory risks.',
        'Helped prepare an end-to-end system demonstration and business pitch, including POS promotion and loyalty workflows.',
      ],
      stack: ['Odoo', 'Purchase', 'Inventory', 'POS', 'Business Analysis'],
      visualClass: 'project-visual--odoo',
      visualLabel: 'ERP',
    },
  ],
};

export const contactContent = {
  description: 'I’m open to software development, data-focused projects, and opportunities to learn and contribute. Feel free to reach out.',
  socialLinks: [
    { name: 'Email', value: 'satpanha618@gmail.com', url: 'mailto:satpanha618@gmail.com' },
    { name: 'GitHub', value: 'github.com/satpanha', url: 'https://github.com/satpanha' },
    { name: 'LinkedIn', value: 'linkedin.com/in/sat-panha', url: 'https://www.linkedin.com/in/sat-panha/' },
  ],
};
