import { useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { createRoot } from 'react-dom/client'
import { motion, MotionConfig, useReducedMotion } from 'framer-motion'
import { demoUrl, selectRepositories } from './github'
import type { Repository, SortOrder } from './github'
import { education, featured, languages, profile, skills, softSkills } from './profile'
import { useRepositories } from './use-repositories'
import './styles.css'

const paths = {
  arrow: 'M5 12h14m-6-6 6 6-6 6',
  external: 'M7 17 17 7M7 7h10v10',
  download: 'M12 3v12m-4-4 4 4 4-4M5 16v4h14v-4',
  star: 'm12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2-5.6-3-5.6 3 1.1-6.2L3 9.6l6.2-.9z',
  fork: 'M6 8v2a3 3 0 0 0 3 3h3m6-5v2a3 3 0 0 1-3 3h-3m0 0v2m-8-9a2 2 0 1 0 4 0 2 2 0 1 0-4 0zm12 0a2 2 0 1 0 4 0 2 2 0 1 0-4 0zm-6 12a2 2 0 1 0 4 0 2 2 0 1 0-4 0z',
  search: 'M21 21l-4.4-4.4M19 11a8 8 0 1 1-16 0 8 8 0 0 1 16 0z',
  menu: 'M4 7h16M4 12h16M4 17h16',
  close: 'm6 6 12 12M18 6 6 18',
  refresh: 'M20 7v5h-5M4 17v-5h5m10.2-3A8 8 0 0 0 6 6m-1.2 9A8 8 0 0 0 18 18',
} as const

const cvUrl = '/Noreddine_EL_BAZ_PFE.pdf'
const portraitUrl = new URL('./profile-photo.webp', import.meta.url).href
const navigation = [
  ['projects', 'Projects'],
  ['experience', 'Background'],
  ['repositories', 'Repositories'],
  ['contact', 'Contact'],
] as const

function Icon({ name }: { name: keyof typeof paths }) {
  return (
    <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24"
      fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d={paths[name]} />
    </svg>
  )
}

function External({ href, children, className }: { href: string; children: ReactNode; className?: string }) {
  return <a href={href} className={className} target="_blank" rel="noopener noreferrer">{children}</a>
}

function Header() {
  const [open, setOpen] = useState(false)
  const menuButton = useRef<HTMLButtonElement>(null)

  return (
    <header className="topbar">
      <div className="shell nav-shell">
        <a className="brand" href="#top" aria-label={profile.name + ', home'}>{profile.name}</a>
        <button ref={menuButton} className="menu-toggle" type="button" aria-expanded={open}
          aria-controls="site-nav" onClick={() => setOpen(!open)} aria-label={open ? 'Close navigation' : 'Open navigation'}>
          <Icon name={open ? 'close' : 'menu'} />
        </button>
        <nav id="site-nav" aria-label="Main navigation" className={open ? 'nav-links is-open' : 'nav-links'}
          onKeyDown={event => {
            if (event.key === 'Escape' && open) {
              setOpen(false)
              menuButton.current?.focus()
            }
          }}>
          {navigation.map(([id, label]) => (
            <a key={id} href={'#' + id} onClick={() => setOpen(false)}>{label}</a>
          ))}
        </nav>
        <a className="button outline nav-cv" href={cvUrl} download>Download CV <Icon name="download" /></a>
      </div>
    </header>
  )
}

function Hero() {
  const reduceMotion = useReducedMotion()
  return (
    <section className="shell hero" aria-labelledby="hero-title">
      <motion.div className="hero-copy" initial={reduceMotion ? false : { opacity: 0.9, y: 5 }}
        animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.22 }}>
        <p className="availability">Open to a PFE internship</p>
        <h1 id="hero-title">Noreddine <span>EL BAZ</span></h1>
        <p className="headline">Backend, full-stack &amp; DevOps</p>
        <p className="lead">I’m a software engineering student working on backend services, real-time messaging, and the infrastructure that runs them.</p>
        <div className="hero-actions">
          <a className="button primary" href="#projects">See my work <Icon name="arrow" /></a>
          <a className="button outline" href={cvUrl} download>Download CV <Icon name="download" /></a>
        </div>
      </motion.div>
      <div className="hero-profile">
        <img className="hero-portrait" src={portraitUrl} alt={'Portrait of ' + profile.name}
          width={1254} height={1254} fetchPriority="high" decoding="async" />
        <aside className="hero-note">
          <p>{profile.location}</p>
          <p>1337 School · 42 Network</p>
          <p>Common Core completed</p>
          <div>
            <External className="text-link" href={profile.github}>GitHub <Icon name="external" /></External>
            <External className="text-link" href={profile.linkedin}>LinkedIn <Icon name="external" /></External>
          </div>
        </aside>
      </div>
    </section>
  )
}

function MessageFlow() {
  return (
    <figure className="message-flow">
      <figcaption>How HirePath delivers a message</figcaption>
      <ol className="flow-stages" aria-label="Message delivery flow">
        <li className="flow-step"><span>React</span><small>Messaging interface</small></li>
        <li className="flow-step flow-service"><span>Chat service</span><small>Spring Boot</small></li>
        <li className="flow-step"><span>Message saved</span><small>PostgreSQL</small></li>
      </ol>
      <div className="flow-branch" aria-hidden="true"><span /></div>
      <ul className="flow-outcomes" aria-label="Delivery outcomes">
        <li className="flow-step"><span>Recipient online</span><small>Live update via STOMP</small></li>
        <li className="flow-step"><span>Recipient offline</span><small>Fetch pending on reconnect</small></li>
      </ul>
    </figure>
  )
}

function Projects() {
  const [hirePath, ...otherProjects] = featured

  return (
    <section id="projects" className="shell page-section projects-section" aria-label="Selected projects">
      <article className="case-study">
        <div className="case-copy">
          <h2>{hirePath.name}</h2>
          <p className="case-role">{hirePath.role}</p>
          <p>{hirePath.summary}</p>
          <div className="case-decision">
            <h3>Handling offline recipients</h3>
            <p>We saved messages so recipients could fetch pending messages when they reconnected.</p>
          </div>
          <p className="tech-line">{hirePath.technologies.join(' · ')}</p>
          <External className="text-link" href={profile.github + '/' + hirePath.repo + '#noel-baz---po-developer'}>
            Read my HirePath contribution <Icon name="external" />
          </External>
        </div>
        <MessageFlow />
      </article>

      <div className="project-list">
        {otherProjects.map(project => (
          <article className="project-row" key={project.repo}>
            <h3>{project.name}</h3>
            <div>
              <h4>{project.title}</h4>
              <p>{project.summary}</p>
              <p className="tech-line">{project.technologies.join(' · ')}</p>
            </div>
            <External className="text-link" href={profile.github + '/' + project.repo}>
              View {project.name} source <Icon name="external" />
            </External>
          </article>
        ))}
      </div>
      <a className="text-link project-index-link" href="#repositories">Browse all public repositories <Icon name="arrow" /></a>
    </section>
  )
}

function Background() {
  return (
    <section id="experience" className="background-band" aria-labelledby="background-title">
      <div className="shell page-section">
        <div className="background-intro" id="about">
          <h2 id="background-title">Background</h2>
          <p>I completed the Common Core at 1337 School and gained hands-on experience with systems programming, networking, and team software development. At Axis, I built an Android application using Java.</p>
        </div>
        <div className="background-grid">
          <div>
            <h3 className="column-title">Experience</h3>
            <article className="timeline-item">
              <p className="entry-date">Mar–May 2024</p>
              <h4>Axis</h4>
              <p>Mobile Application Development Intern</p>
            </article>
            <article className="timeline-item">
              <p className="entry-date">42 Network team project</p>
              <h4>HirePath</h4>
              <p>Product Owner &amp; developer</p>
            </article>
          </div>
          <div>
            <h3 className="column-title">Education</h3>
            {education.map(item => (
              <article className="timeline-item" key={item.title}>
                <p className="entry-date">{item.dates}</p>
                <h4>{item.title}</h4>
                {item.detail && <p>{item.detail}</p>}
              </article>
            ))}
          </div>
        </div>
        <div className="background-grid supporting-grid">
          <div>
            <h3 className="column-title">Technical skills</h3>
            <dl className="skill-list">
              {skills.map(skill => (
                <div key={skill.title}><dt>{skill.title}</dt><dd>{skill.items.join(' · ')}</dd></div>
              ))}
            </dl>
          </div>
          <div className="other-skills">
            <div>
              <h3 className="column-title">Languages</h3>
              <dl className="language-list">
                {languages.map(item => <div key={item.name}><dt>{item.name}</dt><dd>{item.level}</dd></div>)}
              </dl>
            </div>
            <div>
              <h3 className="column-title">Soft skills</h3>
              <p>{softSkills.join(' · ')}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

const dateFormat = new Intl.DateTimeFormat('en', { dateStyle: 'medium', timeZone: 'UTC' })
const timeFormat = new Intl.DateTimeFormat('en', { dateStyle: 'medium', timeStyle: 'medium' })

function RepositoryCard({ repo }: { repo: Repository }) {
  const demo = demoUrl(repo)
  return (
    <article className="repo-card">
      <header>
        <h3><External href={repo.html_url}>{repo.name} <Icon name="external" /></External></h3>
        {repo.fork && <span className="fork-label">Fork</span>}
      </header>
      <p>{repo.description || 'No description provided.'}</p>
      {repo.topics.length > 0 && (
        <ul className="topics" aria-label="Topics">{repo.topics.map(topic => <li key={topic}>{topic}</li>)}</ul>
      )}
      <div className="repo-meta">
        <span>{repo.language ?? 'Language unspecified'}</span>
        <span aria-label={repo.stargazers_count + ' stars'}><Icon name="star" /> {repo.stargazers_count}</span>
        <span aria-label={repo.forks_count + ' forks'}><Icon name="fork" /> {repo.forks_count}</span>
        <span>Updated <time dateTime={repo.updated_at}>{dateFormat.format(new Date(repo.updated_at))}</time></span>
      </div>
      {demo && <External className="text-link" href={demo}>Live demo <Icon name="external" /></External>}
    </article>
  )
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

  return (
    <section id="repositories" className="shell page-section repositories-section" aria-labelledby="repos-title">
      <header className="section-heading">
        <div>
          <h2 id="repos-title">GitHub repositories</h2>
          <p>All public repositories. Refreshed every minute while this tab is active.</p>
        </div>
        <External className="text-link" href={profile.github}>GitHub profile <Icon name="external" /></External>
      </header>
      <div className="repo-controls" role="search" aria-label="Filter GitHub repositories">
        <label className="search-control">
          <span>Search</span>
          <div><Icon name="search" /><input type="search" value={search}
            onChange={event => setSearch(event.target.value)} placeholder="Name, topic, or technology" /></div>
        </label>
        <label>
          <span>Language</span>
          <select value={selectedLanguage} onChange={event => setLanguage(event.target.value)}>
            <option value="">All languages</option>
            {languageOptions.map(option => <option key={option}>{option}</option>)}
          </select>
        </label>
        <label>
          <span>Sort by</span>
          <select value={sort} onChange={event => setSort(event.target.value as SortOrder)}>
            <option value="updated">Recently updated</option>
            <option value="stars">Most stars</option>
            <option value="forks">Most forks</option>
            <option value="name">Name A–Z</option>
          </select>
        </label>
        <button className="button outline refresh-button" type="button"
          disabled={busy || retryAt > Date.now()} onClick={() => void refresh()}>
          <Icon name="refresh" /> Refresh
        </button>
      </div>
      <div className="repo-status" role="status">
        {busy && !snapshot && <span>Loading public repositories.</span>}
        {snapshot && <span>{visible.length} of {items.length} public repositories · {busy ? 'Refreshing' : 'Last checked ' + timeFormat.format(new Date(snapshot.checkedAt))}</span>}
      </div>
      {error && (
        <p className="repo-notice" role="status">
          {error}{snapshot ? ' Showing the last available results.' : ''}
          {retryAt > 0 ? ' Next eligible refresh at ' + timeFormat.format(new Date(retryAt)) + '.' : ''}
        </p>
      )}
      {snapshot && visible.length === 0 && (
        <p className="repo-notice">{items.length > 0 ? 'No repositories match your filters.' : 'This GitHub account has no public repositories.'}</p>
      )}
      <div className="repo-grid">{visible.map(repo => <RepositoryCard key={repo.id} repo={repo} />)}</div>
    </section>
  )
}

function Contact() {
  return (
    <section id="contact" className="contact" aria-labelledby="contact-title">
      <div className="shell contact-inner">
        <div>
          <h2 id="contact-title">Let’s talk about your team.</h2>
          <p>I’m looking for an end-of-studies internship in backend development, full-stack development, or DevOps.</p>
        </div>
        <div className="contact-actions">
          <div>
            <a className="button primary" href={'mailto:' + profile.email}>Email me <Icon name="arrow" /></a>
            <External className="text-link" href={profile.linkedin}>LinkedIn <Icon name="external" /></External>
          </div>
          <a className="contact-address" href={'mailto:' + profile.email}>{profile.email}</a>
        </div>
      </div>
    </section>
  )
}

function App() {
  return (
    <MotionConfig reducedMotion="user">
      <a className="skip-link" href="#main">Skip to content</a>
      <div id="top">
        <Header />
        <main id="main" tabIndex={-1}>
          <Hero />
          <Projects />
          <Background />
          <Repositories />
          <Contact />
        </main>
        <footer className="site-footer">
          <div className="shell footer-row">
            <p>© {new Date().getFullYear()} {profile.name}</p>
            <nav aria-label="Footer">
              <External href={profile.github}>GitHub</External>
              <a href={cvUrl} download>Download CV</a>
              <a href="#top">Back to top</a>
            </nav>
          </div>
        </footer>
      </div>
    </MotionConfig>
  )
}

createRoot(document.getElementById('root')!).render(<App />)
