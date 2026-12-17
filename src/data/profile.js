/**
 * Central portfolio profile configuration.
 * Edit this file to customize your name, bio, education, resume path,
 * social links, and contact details across the entire website.
 */
export const profile = {
  name: 'Thiruppathi U',
  initials: 'TU',
  role: 'Full-Stack Developer',
  greeting: "Hello, I'm",
  availabilityBadge: 'Open to Software Developer Opportunities',
  heroSummary:
    "I'm a passionate developer who enjoys building practical applications and solving real-world problems through technology. I work with modern frontend and backend technologies and continuously improve my development skills.",

  social: {
    githubUrl: 'https://github.com/tthiruppathi696',
    githubDisplay: 'github.com/tthiruppathi696',
    linkedinUrl: 'https://www.linkedin.com/in/thiruppathi-u-948a6a372/',
    linkedinDisplay: 'linkedin.com/in/thiruppathi-u-948a6a372',
  },

  about: {
    title: 'About Me',
    lead: 'Engineering reliable full-stack applications with clean frontend craft and structured backend architecture.',
    paragraphs: [
      "I'm an aspiring Full-Stack Developer interested in building scalable applications and creating useful digital experiences.",
      'I have experience working with frontend development, Java programming, databases, REST APIs, and backend development.',
      'I enjoy learning new technologies, solving programming problems, and developing projects that address real-world challenges.',
    ],
    currentFocus:
      'My current focus is improving my full-stack development skills—deepening my work with React.js, Spring Boot, REST API design, and relational database modeling—to become a confident software developer.',
    education: {
      degree: 'B.Tech in Computer Science and Business Systems',
      institution: 'Sona College of Technology, Salem',
      period: '2025 – 2029',
      location: 'Tenkasi, India',
      coursework: 'Data Structures, OOP in Java, Database Management Systems, Web Engineering',
      note: 'Academic record (update details anytime in src/data/profile.js)',
    },
    interests: [
      'Full-Stack Web Architecture',
      'RESTful API Design',
      'Relational Database Modeling',
      'Responsive UI Engineering',
    ],
    journey: [
      {
        stage: 'Phase 01',
        title: 'Programming & Frontend Foundations',
        description:
          'Built a strong grounding in C, Java, HTML, CSS, JavaScript, and responsive layout design.',
      },
      {
        stage: 'Phase 02',
        title: 'Backend Systems & Relational Databases',
        description:
          'Developed server-side logic, authentication workflows, and SQL schemas with Spring Boot, Django, MySQL, and PostgreSQL.',
      },
      {
        stage: 'Phase 03',
        title: 'End-to-End Full-Stack Applications',
        description:
          'Combined React interfaces with REST APIs and modern tooling to build practical, real-world software projects.',
      },
    ],
  },

  resume: {
    pdfPath: '/resume.pdf',
    fileName: 'Thiruppathi-U-Resume.pdf',
    summary:
      'Aspiring Full-Stack Developer experienced in Java, Spring Boot, Python, Django, React.js, REST APIs, and relational databases (MySQL & PostgreSQL). Focused on clean architecture, maintainable code, and practical problem-solving.',
    skillsSummary: [
      { label: 'Programming', value: 'Java, Python, JavaScript, C' },
      { label: 'Frontend', value: 'HTML5, CSS3, React.js, Tailwind CSS' },
      { label: 'Backend & APIs', value: 'Spring Boot, Nodejs, REST APIs' },
      { label: 'Databases & Tools', value: 'MySQL, PostgreSQL, Git, GitHub, VS Code, Postman, XAMPP' },
    ],
  },

  contact: {
    email: 'tthiruppathi696@gmail.com',
    isEmailPlaceholder: false,
    location: 'Tenkasi, India',
    responseNote: 'Available for internships, entry-level roles, and collaborative projects.',
  },

  footer: {
    tagline:
      'Building practical full-stack web applications with clean code, thoughtful interfaces, and reliable backend engineering.',
  },
};
