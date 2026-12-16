/**
 * Technical skills data grouped by category.
 * Update items here to add, remove, or reorder skills without changing component code.
 * Icon keys are mapped to react-icons / lucide-react inside Skills.jsx.
 */
export const skillCategories = [
  {
    id: 'programming',
    title: 'Programming',
    description: 'Core languages used for problem-solving, application logic, and scripting.',
    accent: 'sky',
    items: [
      { name: 'Java', icon: 'java' },
      { name: 'Python', icon: 'python' },
      { name: 'JavaScript', icon: 'javascript' },
      { name: 'C', icon: 'c' },
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend',
    description: 'Building responsive, accessible, and component-driven user interfaces.',
    accent: 'indigo',
    items: [
      { name: 'HTML', icon: 'html' },
      { name: 'CSS', icon: 'css' },
      { name: 'React.js', icon: 'react' },
      { name: 'Tailwind CSS', icon: 'tailwind' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend',
    description: 'Designing structured server-side services, business logic, and APIs.',
    accent: 'emerald',
    items: [
      { name: 'Spring Boot', icon: 'springboot' },
      { name: 'Django', icon: 'django' },
      { name: 'REST APIs', icon: 'api' },
    ],
  },
  {
    id: 'database',
    title: 'Database',
    description: 'Modeling relational schemas, queries, and persistent application data.',
    accent: 'amber',
    items: [
      { name: 'MySQL', icon: 'mysql' },
      { name: 'PostgreSQL', icon: 'postgresql' },
    ],
  },
  {
    id: 'tools',
    title: 'Tools',
    description: 'Daily workflow tools for version control, API testing, and local environments.',
    accent: 'violet',
    items: [
      { name: 'Git', icon: 'git' },
      { name: 'GitHub', icon: 'github' },
      { name: 'VS Code', icon: 'vscode' },
      { name: 'Postman', icon: 'postman' },
      { name: 'XAMPP', icon: 'xampp' },
    ],
  },
];
