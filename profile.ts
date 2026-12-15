export const profile = {
  name: 'Noreddine EL BAZ',
  github: 'https://github.com/elbaznoreddine',
  linkedin: 'https://www.linkedin.com/in/noreddine-el-baz-189608362/',
  email: 'noreddineelbaz15@gmail.com',
  location: 'Casablanca, Morocco',
}

export const featured = [
  {
    name: 'HirePath',
    category: 'Full stack · Product Owner',
    title: 'Microservices Web Application',
    summary: 'A team-built professional networking and recruitment platform with a React frontend and Spring Boot and NestJS services behind an API gateway.',
    contribution: 'I served as Product Owner and developer, contributing to chat, notifications, and user relationships, as well as the messaging, connections, and profile interfaces.',
    technologies: ['Java', 'Spring Boot', 'NestJS', 'React', 'PostgreSQL', 'MinIO'],
    repo: 'HirePath',
    icon: 'network',
  },
  {
    name: 'webserv',
    category: 'Systems programming',
    title: 'Event-Driven HTTP Server',
    summary: 'A non-blocking C++98 HTTP/1.1 server that uses TCP sockets and poll() to handle concurrent connections.',
    contribution: 'Implemented request parsing and response handling for GET, POST, and DELETE, alongside configurable routing, file uploads, and CGI execution.',
    technologies: ['C++98', 'HTTP/1.1', 'TCP sockets', 'poll()'],
    repo: 'webserv',
    icon: 'terminal',
  },
  {
    name: 'Inception',
    category: 'DevOps · Infrastructure',
    title: 'Containerized Web Infrastructure',
    summary: 'A Docker Compose stack running WordPress with PHP-FPM, MariaDB, and Nginx as the single HTTPS entry point.',
    contribution: 'Built custom service images and configured a private bridge network, persistent volumes, and TLS termination.',
    technologies: ['Docker', 'Docker Compose', 'Nginx', 'MariaDB', 'Linux'],
    repo: 'inception',
    icon: 'layers',
  },
] as const

export const skills = [
  { title: 'Backend & APIs', items: ['Java', 'Spring Boot', 'NestJS', 'Microservices', 'REST APIs'] },
  { title: 'Frontend & mobile', items: ['React', 'JavaScript', 'HTML', 'CSS', 'Java for Android'] },
  { title: 'DevOps & infrastructure', items: ['Docker', 'Docker Compose', 'Linux / Unix', 'Nginx', 'Git', 'AWS'] },
  { title: 'Data & storage', items: ['PostgreSQL', 'MariaDB', 'MinIO'] },
  { title: 'Systems & fundamentals', items: ['C', 'C++', 'Networking', 'Operating systems', 'Systems programming', 'OOP', 'Algorithms & data structures'] },
]

export const education = [
  { dates: '2024 – Present', title: '1337 School · 42 Network', detail: 'Software engineering, Common Core completed. Peer-to-peer, project-based training in software development, algorithms, operating systems, and networking.' },
  { dates: '2022 – 2024', title: 'Specialized Technician Diploma (DTS)', detail: 'Digital Development, Mobile Applications option.' },
  { dates: '2022', title: 'Baccalaureate in Physical Sciences', detail: '' },
]

export const softSkills = ['Leadership', 'Teamwork', 'Communication', 'Problem-solving', 'Adaptability', 'Time management', 'Prioritization', 'Product ownership']
export const languages = [
  { name: 'Arabic', level: 'Native' },
  { name: 'English', level: 'Intermediate' },
  { name: 'French', level: 'Intermediate' },
]
