/**
 * Data-driven Featured Projects list.
 *
 * Add, edit, remove, or reorder projects here; Projects.jsx renders them dynamically.
 * - `image`: Optional screenshot path in `public/images/` (e.g. '/images/project.png').
 * - `status`: Optional badge string (e.g. 'Live', 'In Development'). Leave empty to omit.
 * - `githubUrl`: Optional GitHub repository URL. Leave empty ('') to hide the GitHub button.
 * - `liveUrl`: Optional live demo URL. Leave empty ('') to hide the Live Demo button.
 */
export const projects = [
  {
    id: 'patient-management',
    title: 'Patient Registration and Management System',
    category: 'Healthcare Workflow Application',
    status: 'In Development',
    description:
      'A patient management application designed to streamline patient registration and related healthcare workflows.',
    technologies: ['Java', 'Spring Boot', 'MySQL/MariaDB', 'REST APIs', 'React.js'],
    image: null, // Optional: '/images/patient-management.png'
    previewVariant: 'healthcare',
    githubUrl: '', // Add your GitHub repo URL when ready
    liveUrl: '', // Add live demo URL only when deployed
  },
{
  id: 'leela-hotel',
  title: 'Leela Hotel Website',
  category: 'Responsive Web Experience',
  status: 'Live Demo Available',
  description:
    'A responsive hotel website showcasing hotel properties, destinations, and an attractive browsing experience.',
  technologies: ['HTML', 'CSS', 'JavaScript', 'Tailwind CSS'],
  image: `${import.meta.env.BASE_URL}images/leelaproject.png`,
  previewVariant: 'hospitality',
  githubUrl: 'https://github.com/tthiruppathi696/leela_Web_site.git',
  liveUrl: 'https://tthiruppathi696.github.io/leela_Web_site/',
},

];
