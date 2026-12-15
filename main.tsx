import { useState } from 'react'
import type { ReactNode } from 'react'
import { createRoot } from 'react-dom/client'
import { motion, MotionConfig } from 'framer-motion'
import { demoUrl, selectRepositories } from './github'
import type { Repository, SortOrder } from './github'
import { education, featured, languages, profile, skills, softSkills } from './profile'
import { useRepositories } from './use-repositories'
import './styles.css'

const paths = {
  arrow: 'M5 12h14m-6-6 6 6-6 6',
  external: 'M7 17 17 7M7 7h10v10',
  download: 'M12 3v12m-4-4 4 4 4-4M5 16v4h14v-4',
  code: 'm8 6-6 6 6 6m8-12 6 6-6 6m-2-16-4 20',
  network: 'M5 8v8m14-8v8M5 12h14M3 3h4v5H3zm14 0h4v5h-4zM3 16h4v5H3zm14 0h4v5h-4z',
  terminal: 'M3 4h18v16H3zm4 5 3 3-3 3m6 0h4',
  layers: 'm12 3 9 5-9 5-9-5zm-9 9 9 5 9-5M3 16l9 5 9-5',
  star: 'm12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2-5.6-3-5.6 3 1.1-6.2L3 9.6l6.2-.9z',
  fork: 'M6 8v2a3 3 0 0 0 3 3h3m6-5v2a3 3 0 0 1-3 3h-3m0 0v2m-8-9a2 2 0 1 0 4 0 2 2 0 1 0-4 0zm12 0a2 2 0 1 0 4 0 2 2 0 1 0-4 0zm-6 12a2 2 0 1 0 4 0 2 2 0 1 0-4 0z',
  search: 'M21 21l-4.4-4.4M19 11a8 8 0 1 1-16 0 8 8 0 0 1 16 0z',
  menu: 'M4 7h16M4 12h16M4 17h16',
} as const

function Icon({ name }: { name: keyof typeof paths }) {
  return <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d={paths[name]} /></svg>
}

function External({ href, children, className }: { href: string; children: ReactNode; className?: string }) {
  return <a href={href} className={className} target="_blank" rel="noopener noreferrer">{children}</a>
}

function Tags({ items }: { items: readonly string[] }) {
  return <ul className="tags" aria-label="Technologies">{items.map(item => <li key={item}>{item}</li>)}</ul>
}

function SectionTitle({ label, title, id }: { label: string; title: string; id: string }) {
  return <header className="section-heading"><p className="eyebrow">{label}</p><h2 id={id}>{title}</h2></header>
}

const navigation = [['about', 'About'], ['projects', 'Projects'], ['repositories', 'GitHub'], ['experience', 'Experience'], ['contact', 'Contact']]

function Header() {
  const [open, setOpen] = useState(false)
  return <header className="topbar">
    <div className="shell nav-shell">
      <a className="brand" href="#top" aria-label="Noreddine EL BAZ, home"><span className="brand-icon"><Icon name="code" /></span> Noreddine<span className="brand-last"> EL BAZ</span></a>
      <button className="menu-toggle" type="button" aria-expanded={open} aria-controls="site-nav" onClick={() => setOpen(!open)} aria-label={open ? 'Close navigation' : 'Open navigation'}><Icon name="menu" /></button>
      <nav id="site-nav" aria-label="Main navigation" className={open ? 'nav-links is-open' : 'nav-links'} onKeyDown={event => { if (event.key === 'Escape') setOpen(false) }}>
        {navigation.map(([id, label]) => <a key={id} href={'#' + id} onClick={() => setOpen(false)}>{label}</a>)}
      </nav>
      <a className="nav-cv" href="/Noreddine_EL_BAZ_PFE.pdf" download>Download CV <Icon name="download" /></a>
    </div>
  </header>
}

function Hero() {
  return <section className="hero shell" aria-labelledby="hero-title">
    <motion.div className="hero-copy" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }}>
      <p className="availability"><span /> Available for a PFE internship</p>
      <h1 id="hero-title">Noreddine<br /><span>EL BAZ<span className="period">.</span></span></h1>
      <p className="headline">Backend · Full Stack · DevOps</p>
      <p className="lead">I’m a software engineering student at 1337 School. I build backend services and web applications, and configure the container infrastructure that runs them.</p>
      <div className="flex flex-wrap gap-3">
        <a className="button primary" href="#projects">View projects <Icon name="arrow" /></a>
        <a className="button secondary" href="/Noreddine_EL_BAZ_PFE.pdf" download>Download CV <Icon name="download" /></a>
      </div>
    </motion.div>
    <div className="stack-board" aria-hidden="true">
      <div className="board-bar"><span><i /><i /><i /></span><span>Application stack</span></div>
      <div className="board-grid">
        <div className="diagram">
          <div className="diagram-node"><Icon name="code" /><span>Frontend<small>React</small></span></div>
          <div className="diagram-connector" />
          <div className="diagram-node active"><Icon name="network" /><span>Backend services<small>Spring Boot · NestJS</small></span></div>
          <div className="diagram-connector" />
          <div className="diagram-node"><Icon name="layers" /><span>Infrastructure<small>Docker · Linux</small></span></div>
        </div>
      </div>
    </div>
  </section>
}

function Projects() {
  return <section id="projects" className="band"><div className="shell section-space">
    <SectionTitle label="Selected work" title="Featured projects" id="featured-title" />
    <div className="project-grid">
      {featured.map(project => <motion.article key={project.repo} whileHover={{ y: -4 }} transition={{ duration: 0.18 }} className="project-card">
        <span className="project-icon"><Icon name={project.icon} /></span>
        <p className="project-category">{project.category}</p>
        <h3>{project.name}</h3>
        <p className="project-type">{project.title}</p>
        <p>{project.summary}</p>
        <p className="contribution">{project.contribution}</p>
        <Tags items={project.technologies} />
        <External className="project-link" href={profile.github + '/' + project.repo}>View {project.name} on GitHub <Icon name="external" /></External>
      </motion.article>)}
    </div>
  </div></section>
}

const dateFormat = new Intl.DateTimeFormat('en', { dateStyle: 'medium', timeZone: 'UTC' })
const timeFormat = new Intl.DateTimeFormat('en', { dateStyle: 'medium', timeStyle: 'short' })

function RepositoryCard({ repo }: { repo: Repository }) {
  const demo = demoUrl(repo)
  return <article className="repo-card">
    <header><div className="repo-title"><Icon name="code" /><h3><External href={repo.html_url}>{repo.name}</External></h3></div>{repo.fork && <span className="fork-label">Fork</span>}</header>
    <p>{repo.description || 'No description provided.'}</p>
    {repo.topics.length > 0 && <Tags items={repo.topics} />}
    <div className="repo-meta">
      <span>{repo.language ?? 'Language unspecified'}</span>
      <span aria-label={repo.stargazers_count + ' stars'}><Icon name="star" /> {repo.stargazers_count}</span>
      <span aria-label={repo.forks_count + ' forks'}><Icon name="fork" /> {repo.forks_count}</span>
    </div>
    <footer><span>Updated <time dateTime={repo.updated_at}>{dateFormat.format(new Date(repo.updated_at))}</time></span>{demo && <External href={demo}>Live demo <Icon name="external" /></External>}</footer>
  </article>
}

function Repositories() {
  const { snapshot, busy, error, retryAt, refresh } = useRepositories()
  const [search, setSearch] = useState('')
  const [language, setLanguage] = useState('')
  const [sort, setSort] = useState<SortOrder>('updated')
  const items = snapshot?.items ?? []
  const languageOptions = [...new Set(items.map(repo => repo.language ?? 'Unspecified'))].sort()
  const selectedLanguage = languageOptions.includes(language) ? language : ''
  const visible = selectRepositories(items, search, selectedLanguage, sort)
  return <section id="repositories" className="shell section-space">
    <div className="section-row">
      <SectionTitle label="Public code" title="GitHub repositories" id="repos-title" />
      <External className="text-link" href={profile.github}>GitHub profile <Icon name="external" /></External>
    </div>
    <div className="repo-controls" role="search" aria-label="Filter GitHub repositories">
      <label className="search-control"><span>Search</span><div><Icon name="search" /><input type="search" value={search} onChange={event => setSearch(event.target.value)} placeholder="Name, topic, or technology" /></div></label>
      <label><span>Language</span><select value={selectedLanguage} onChange={event => setLanguage(event.target.value)}><option value="">All languages</option>{languageOptions.map(option => <option key={option}>{option}</option>)}</select></label>
      <label><span>Sort by</span><select value={sort} onChange={event => setSort(event.target.value as SortOrder)}><option value="updated">Recently updated</option><option value="stars">Most stars</option><option value="forks">Most forks</option><option value="name">Name A–Z</option></select></label>
    </div>
    <div className="repo-status" role="status">
      {busy && !snapshot && <span>Loading public repositories…</span>}
      {snapshot && <span>{visible.length} of {items.length} public repositories · {busy ? 'Refreshing…' : 'Last checked ' + timeFormat.format(new Date(snapshot.checkedAt))}</span>}
    </div>
    {error && <div className="repo-notice" role="status">
      <p>{error}{snapshot ? ' Showing the last available results.' : ''}{retryAt > 0 ? ' Next eligible refresh at ' + timeFormat.format(new Date(retryAt)) + '.' : ''}</p>
      {retryAt === 0 && <button className="button secondary" type="button" onClick={() => void refresh()}>Retry</button>}
    </div>}
    {snapshot && visible.length === 0 && <p className="empty-state">{items.length > 0 ? 'No repositories match your filters.' : 'This GitHub account has no public repositories.'}</p>}
    <div className="repo-grid" aria-labelledby="repos-title">{visible.map(repo => <RepositoryCard key={repo.id} repo={repo} />)}</div>
  </section>
}

function Background() {
  return <>
    <section id="about" className="shell section-space about-grid">
      <div className="about-copy">
        <SectionTitle label="Profile" title="About me" id="about-title" />
        <p>I completed the Common Core at 1337 School, part of the 42 Network. The program gave me hands-on practice with systems programming, networking, and collaborative software development.</p>
        <p>I’m looking for an end-of-studies internship in backend development, full-stack development, or DevOps.</p>
        <p className="location">{profile.location}</p>
      </div>
      <div className="skill-panel" aria-labelledby="skills-title">
        <h3 id="skills-title">Technical skills</h3>
        <div className="skill-grid">{skills.map(skill => <div key={skill.title}><h4>{skill.title}</h4><Tags items={skill.items} /></div>)}</div>
      </div>
    </section>
    <section id="experience" className="band"><div className="shell section-space">
      <SectionTitle label="Background" title="Experience & education" id="experience-title" />
      <div className="background-grid">
        <div className="background-column"><h3>Professional experience</h3>
          <article className="timeline-item"><p className="timeline-date">Mar – May 2024</p><h4>Mobile Application Development Intern</h4><p>Axis</p><p className="detail">Developed an Android application using Java during a two-month internship.</p></article>
          <h3>Leadership</h3>
          <article className="timeline-item"><p className="timeline-date">HirePath · 42 curriculum</p><h4>Product Owner & developer</h4><p className="detail">Served as Product Owner on the HirePath team while contributing to both backend services and React interfaces.</p></article>
        </div>
        <div className="background-column"><h3>Education</h3>
          {education.map(item => <article className="timeline-item" key={item.title}><p className="timeline-date">{item.dates}</p><h4>{item.title}</h4>{item.detail && <p className="detail">{item.detail}</p>}</article>)}
        </div>
      </div>
      <div className="background-grid supporting-grid">
        <div><h3>Soft skills</h3><ul className="tags">{softSkills.map(skill => <li key={skill}>{skill}</li>)}</ul></div>
        <div><h3>Languages</h3><dl className="languages">{languages.map(item => <div key={item.name}><dt>{item.name}</dt><dd>{item.level}</dd></div>)}</dl></div>
      </div>
    </div></section>
  </>
}

function Contact() {
  return <section id="contact" className="shell section-space">
    <div className="contact-panel">
      <div><SectionTitle label="Contact" title="Let’s talk about your team." id="contact-title" /><p>Open to PFE internship opportunities in backend, full-stack development, and DevOps.</p></div>
      <div className="contact-links">
        <a className="button primary" href={'mailto:' + profile.email}>Email me <Icon name="arrow" /></a>
        <External className="button secondary" href={profile.linkedin}>LinkedIn <Icon name="external" /></External>
        <a className="email" href={'mailto:' + profile.email}>{profile.email}</a>
      </div>
    </div>
  </section>
}

function App() {
  return <MotionConfig reducedMotion="user">
    <a className="skip-link" href="#main">Skip to content</a>
    <div id="top"><Header />
      <main id="main">
        <Hero />
        <Projects />
        <Background />
        <Repositories />
        <Contact />
      </main>
      <footer className="site-footer"><div className="shell footer-row">
        <p>© {new Date().getFullYear()} {profile.name}</p>
        <nav aria-label="Footer"><External href={profile.github}>GitHub</External><External href={profile.linkedin}>LinkedIn</External><a href="#top">Back to top ↑</a></nav>
      </div></footer>
    </div>
  </MotionConfig>
}

createRoot(document.getElementById('root')!).render(<App />)
