export const profile = {
  name: 'Noreddine EL BAZ',
  github: 'https://github.com/elbaznoreddine',
  linkedin: 'https://www.linkedin.com/in/noreddine-el-baz-189608362/',
  email: 'noreddineelbaz15@gmail.com',
  location: 'Casablanca, Morocco',
}

export const featured = [
  {
    name: 'Findoo',
    role: 'Product Owner & developer · Team project',
    summary: 'I worked on chat, connection requests, and live notifications for a recruitment and professional networking platform.',
    technologies: ['Java', 'Spring Boot', 'NestJS', 'React', 'PostgreSQL', 'MinIO'],
    website: 'https://findoo.tech',
  },
  {
    name: 'webserv',
    title: 'Event-Driven HTTP Server',
    summary: 'A non-blocking C++98 HTTP/1.1 server that uses TCP sockets and poll() to handle concurrent connections.',
    technologies: ['C++98', 'HTTP/1.1', 'TCP sockets', 'poll()'],
    repo: 'webserv',
  },
  {
    name: 'Inception',
    title: 'Containerized Web Infrastructure',
    summary: 'A Docker Compose stack running WordPress with PHP-FPM, MariaDB, and Nginx as the single HTTPS entry point.',
    technologies: ['Docker', 'Docker Compose', 'Nginx', 'MariaDB', 'Linux'],
    repo: 'inception',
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
