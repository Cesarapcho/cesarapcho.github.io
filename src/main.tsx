import { StrictMode, useEffect, useRef, useState } from 'react'
import type { FormEvent, PointerEvent, ReactNode } from 'react'
import { createRoot } from 'react-dom/client'
import {
  Brain, ChartLine, Circuitry, Code, DownloadSimple,
  GithubLogo, GraduationCap, IdentificationCard, List, Moon, Pause, Play, Sun, TerminalWindow,
} from '@phosphor-icons/react'
import '@fontsource-variable/manrope/wght.css'
import '@fontsource/ibm-plex-mono/400.css'
import {
  categories, certifications, copy, degreePlan, fullName, github, profile, projectById,
  projects, skills, skillTerm, timeline, university,
} from './content'
import type { Category, Language } from './content'
import './styles.css'

type Theme = 'dark' | 'light'
type Stats = { public_repos: number; followers: number; following: number }
const staticStats: Stats = { public_repos: 9, followers: 4, following: 6 }
const commands = ['help', 'about', 'projects', 'skills', 'timeline', 'certs', 'github', 'contact', 'cv', 'clear'] as const
type Command = typeof commands[number]

function preference(key: string) {
  try { return localStorage.getItem(key) } catch { return null }
}

function persist(key: string, value: string) {
  try { localStorage.setItem(key, value) } catch { /* Private sessions can deny storage. */ }
}

function pdfPath(language: Language) {
  return '/cv-cesar-apcho-' + language + '.pdf'
}

function PdfLink({ lang, className = 'button quiet' }: { lang: Language; className?: string }) {
  return <a className={className} href={pdfPath(lang)} download>
    <DownloadSimple size={19} aria-hidden />{copy[lang].pdf}<span className="filetype">PDF</span>
  </a>
}

function SectionTitle({ id, children }: { id: string; children: ReactNode }) {
  return <h2 id={id} className="section-title">{children}</h2>
}

function Projects({ lang }: { lang: Language }) {
  const t = copy[lang]
  const [filter, setFilter] = useState<Category | 'all'>('all')
  const grid = useRef<HTMLDivElement>(null)
  const visible = projects.filter((project) => filter === 'all' || (project.categories as Category[]).includes(filter))
  const choices = Object.keys(categories) as Category[]

  useEffect(() => {
    const motion = matchMedia('(prefers-reduced-motion: reduce)')
    if (!grid.current?.animate || motion.matches) return
    const animation = grid.current.animate(
      [{ opacity: .9, transform: 'translateY(4px)' }, { opacity: 1, transform: 'none' }],
      { duration: 210, easing: 'cubic-bezier(.22, 1, .36, 1)' },
    )
    const stop = () => animation.cancel()
    motion.addEventListener('change', stop)
    return () => {
      motion.removeEventListener('change', stop)
      stop()
    }
  }, [filter])

  return <section id="proyectos" className="section wrap" aria-labelledby="projects-heading">
    <SectionTitle id="projects-heading">{t.selected}</SectionTitle>
    <div className="filters" role="group" aria-label={t.filters}>
      <button type="button" aria-pressed={filter === 'all'} onClick={() => setFilter('all')}>{t.all}</button>
      {choices.map((key) => <button key={key} type="button" aria-pressed={filter === key}
        onClick={() => setFilter(key)}>{categories[key][lang]}</button>)}
      <span className="result-count" aria-live="polite">{visible.length} {t.count}</span>
    </div>
    <div className="project-grid" ref={grid}>
      {visible.map((project) => <article className="project" key={project.id}>
        <div className={'project-art art-' + project.id} aria-hidden="true">
          {project.id === 'ligura' ? <Circuitry /> : project.id === 'health' ? <ChartLine /> : project.id === 'supply' ? <Brain /> : <Circuitry />}
        </div>
        <div className="project-body">
          <div className="project-meta"><span>{project.context[lang]}</span><span>{project.year}</span></div>
          <h3>{project.title[lang]}</h3>
          <p>{project.summary[lang]}</p>
          <ul className="tags" aria-label={t.skills}>
            {project.tags.map((tag) => <li key={tag}>{tag === 'Sensores' && lang === 'en' ? 'Sensors' : tag === 'Prototipado' && lang === 'en' ? 'Prototyping' : tag}</li>)}
          </ul>
          <details className="project-details">
            <summary>{t.details}</summary>
            <p>{project.detail[lang]}</p>
          </details>
          <div className="project-actions">
            <a href={project.source}><GithubLogo size={18} aria-hidden />{t.source}</a>
            {'demo' in project && <a href={project.demo}><Code size={18} aria-hidden />{t.demo}</a>}
          </div>
        </div>
      </article>)}
    </div>
  </section>
}

function Skills({ lang }: { lang: Language }) {
  const [selected, setSelected] = useState('data')
  const skill = skills.find((item) => item.id === selected)!
  const t = copy[lang]
  return <section id="habilidades" className="section wrap" aria-labelledby="skills-heading">
    <SectionTitle id="skills-heading">{t.skillsTitle}</SectionTitle>
    <div className="skills-shell">
      <div className="skill-buttons" role="group" aria-label={t.skillGroups}>
        {skills.map((item) => <button type="button" key={item.id} aria-pressed={selected === item.id}
          aria-controls="skill-content" onClick={() => setSelected(item.id)}>{item.label[lang]}</button>)}
      </div>
      <label className="skill-picker">
        <span>{t.skillGroups}</span>
        <select value={selected} aria-controls="skill-content" onChange={(event) => setSelected(event.target.value)}>
          {skills.map((item) => <option key={item.id} value={item.id}>{item.label[lang]}</option>)}
        </select>
      </label>
      <div className="skill-content" id="skill-content" aria-live="polite">
        <div className="skill-detail" key={selected}>
          <h3>{skill.label[lang]}</h3>
          <p>{skill.summary[lang]}</p>
          <ul className="tags">
            {skill.tools.map((tool) => <li key={skillTerm(tool, lang)}>{skillTerm(tool, lang)}</li>)}
          </ul>
          <h4>{t.courses}</h4>
          <p className="skill-courses">{skill.courses[lang]}</p>
          {skill.evidence && <>
            <h4>{t.evidenceTitle}</h4>
            <ul className="evidence-list">
              {skill.evidence.map((entry) => typeof entry === 'string' ? projectById(entry) : entry)
                .map((item) => <li key={item.source}><a href={item.source}>{item.title[lang]}</a></li>)}
            </ul>
          </>}
        </div>
      </div>
    </div>
    <p className="skill-source"><a href={degreePlan.source}>{degreePlan.label[lang]}</a></p>
  </section>
}

function Timeline({ lang }: { lang: Language }) {
  const t = copy[lang]
  return <section id="trayectoria" className="section wrap" aria-labelledby="timeline-heading">
    <SectionTitle id="timeline-heading">{t.academic}</SectionTitle>
    <div className="education"><GraduationCap size={28} aria-hidden /><div><strong>{t.education}</strong>
      <p>{university}</p><p>{degreePlan.progress[lang]}</p></div></div>
    <ol className="timeline">
      {timeline.map((item, index) => {
        const project = projectById(item.id)
        return <li key={item.id}>
          <span className="timeline-year">{project.year}</span>
          <details open={index === 0}>
            <summary>{item.title[lang]}</summary>
            <p>{item.detail[lang]}</p>
            <a href={project.source}>{t.evidence}</a>
          </details>
        </li>
      })}
    </ol>
  </section>
}

function Certifications({ lang }: { lang: Language }) {
  const t = copy[lang]
  return <section id="certificaciones" className="section" aria-labelledby="certs-heading">
    <SectionTitle id="certs-heading">{t.certs}</SectionTitle>
    {certifications.length ? <ul className="credentials">
      {certifications.map((item) => <li key={item.url}><strong>{item.name[lang]}</strong>
        <p>{item.issuer} · {item.date}</p><a href={item.url}>{t.verify}</a></li>)}
    </ul> : <p className="subtle">{t.certEmpty}</p>}
  </section>
}

function GitHubStats({ lang }: { lang: Language }) {
  const [stats, setStats] = useState<Stats>(staticStats)
  const [live, setLive] = useState(false)
  const t = copy[lang]
  useEffect(() => {
    const abort = new AbortController()
    const timeout = window.setTimeout(() => abort.abort(), 4500)
    fetch('https://api.github.com/users/Cesarapcho', { signal: abort.signal })
      .then((result) => {
        if (!result.ok) throw new Error('GitHub profile unavailable')
        return result.json() as Promise<Stats>
      }).then((data) => {
        if (Object.keys(staticStats).every((key) => Number.isInteger(data[key as keyof Stats]))) {
          setStats(data)
          setLive(true)
        }
      }).catch(() => { /* The verified snapshot remains visible. */ })
      .finally(() => window.clearTimeout(timeout))
    return () => { abort.abort(); window.clearTimeout(timeout) }
  }, [])

  return <section id="github" className="section" aria-labelledby="github-heading">
    <SectionTitle id="github-heading">{t.github}</SectionTitle>
    <dl className="github-stats">
      {([['public_repos', t.repoCount], ['followers', t.followers], ['following', t.following]] as const)
        .map(([key, label]) => <div key={key}><dt>{label}</dt><dd>{stats[key]}</dd></div>)}
    </dl>
    <p className="stats-caption">{live ? t.live : t.snapshot}</p>
    <a className="inline-link" href={github}><GithubLogo size={18} aria-hidden />{t.githubLink}</a>
  </section>
}

function Terminal({ lang }: { lang: Language }) {
  const [input, setInput] = useState('')
  const [history, setHistory] = useState<Array<{ typed: string; command: Command | null }>>([])
  const inputRef = useRef<HTMLInputElement>(null)
  const logRef = useRef<HTMLDivElement>(null)
  const t = copy[lang]

  useEffect(() => {
    const log = logRef.current
    if (log) log.scrollTop = log.scrollHeight
  }, [history])

  function run(typed: string) {
    const cleaned = typed.trim().toLowerCase()
    if (!cleaned) return
    setInput('')
    if (cleaned === 'clear') {
      setHistory([])
      return
    }
    const command = commands.find((item) => item === cleaned) ?? null
    setHistory((previous) => [...previous.slice(-19), { typed: typed.trim(), command }])
  }

  function result(command: Command | null): ReactNode {
    switch (command) {
      case 'help': return commands.join(' · ')
      case 'about': return fullName + ' · ' + profile[lang]
      case 'projects': return <a href="#proyectos">{t.selected} ({projects.length})</a>
      case 'skills': return <a href="#habilidades">{t.skillsTitle}</a>
      case 'timeline': return <a href="#trayectoria">{t.academic}</a>
      case 'certs': return <a href="#certificaciones">{t.certs}</a>
      case 'github': return <a href="#github">{t.github}</a>
      case 'contact': return <a href="#contacto">{t.terminalNoContact}</a>
      case 'cv': return <a href={pdfPath(lang)} download>{t.pdf} (PDF)</a>
      default: return t.terminalUnknown
    }
  }

  function submit(event: FormEvent) {
    event.preventDefault()
    run(input)
  }

  return <section className="section wrap" aria-labelledby="terminal-heading">
    <SectionTitle id="terminal-heading">{t.terminal}</SectionTitle>
    <div className="terminal">
      <div className="terminal-bar"><TerminalWindow size={19} aria-hidden /><span>cesarapcho@portfolio</span></div>
      <div className="terminal-inner">
        <p className="terminal-intro">{t.terminalIntro}</p>
        <div ref={logRef} role="log" aria-label={t.terminalHistory} className="terminal-log" tabIndex={0}>
          {history.map((entry, index) => <div key={index} className="terminal-entry">
            <div><span className="prompt" aria-hidden>❯</span> {entry.typed}</div><p>{result(entry.command)}</p>
          </div>)}
        </div>
        <form onSubmit={submit}>
          <span className="prompt" aria-hidden>❯</span>
          <input ref={inputRef} aria-label={t.command} type="text" value={input} maxLength={120}
            autoCapitalize="none" autoComplete="off" spellCheck={false} placeholder={t.enterCommand}
            onChange={(event) => setInput(event.target.value)} />
          <button type="submit" className="button quiet">{t.execute}</button>
        </form>
        <div className="command-buttons">
          {(['help', 'projects', 'cv', 'clear'] as const).map((command) => <button key={command}
            type="button" onClick={() => { run(command); inputRef.current?.focus() }}>{command}</button>)}
        </div>
      </div>
    </div>
  </section>
}

function Recruiter({ lang }: { lang: Language }) {
  const t = copy[lang]
  return <main id="contenido" className="wrap recruiter" tabIndex={-1}>
    <header className="recruiter-head">
      <p className="eyebrow">{t.summary}</p>
      <h1>{fullName}</h1>
      <p className="recruiter-focus">{t.focus}</p>
      <p>{profile[lang]}</p>
      <div className="recruiter-actions">
        <PdfLink lang={lang} className="button primary" />
        <a className="button quiet" href={github}><GithubLogo size={19} aria-hidden />@Cesarapcho</a>
      </div>
    </header>
    <section className="recruiter-section">
      <h2>{t.education}</h2><p>{university}</p><p>{degreePlan.progress[lang]}</p>
    </section>
    <section className="recruiter-section">
      <h2>{t.work}</h2>
      <ul className="recruiter-work">
        {projects.map((project) => <li key={project.id}>
          <h3><a href={project.source}>{project.title[lang]}</a></h3>
          <p>{project.year} · {project.context[lang]}</p>
          <p>{project.summary[lang]}</p>
        </li>)}
      </ul>
    </section>
    <section className="recruiter-section">
      <h2>{t.skills}</h2>
      <ul className="recruiter-skills">
        {skills.map((skill) => <li key={skill.id}><strong>{skill.label[lang]}</strong>
          <span>{skill.tools.map((tool) => skillTerm(tool, lang)).join(' · ')}</span></li>)}
      </ul>
    </section>
    {certifications.length > 0 && <Certifications lang={lang} />}
  </main>
}

const desktopMotion = '(min-width: 761px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)'

function Hero({ lang }: { lang: Language }) {
  const t = copy[lang]
  const [paused, setPaused] = useState(() => preference('portfolio-ambient') === 'paused')
  const [visible, setVisible] = useState(false)
  const [pageVisible, setPageVisible] = useState(() => !document.hidden)
  const sectionRef = useRef<HTMLElement>(null)
  const frame = useRef<number | null>(null)
  const tilt = useRef<HTMLDivElement>(null)
  const pointerMotion = useRef<MediaQueryList | null>(null)

  useEffect(() => {
    const section = sectionRef.current
    if (!section || !('IntersectionObserver' in window)) return
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting))
    observer.observe(section)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const update = () => setPageVisible(!document.hidden)
    document.addEventListener('visibilitychange', update)
    return () => document.removeEventListener('visibilitychange', update)
  }, [])

  useEffect(() => {
    pointerMotion.current = matchMedia(desktopMotion)
    return () => {
      if (frame.current !== null) cancelAnimationFrame(frame.current)
    }
  }, [])

  function resetPointer() {
    if (frame.current !== null) cancelAnimationFrame(frame.current)
    frame.current = null
    tilt.current?.style.removeProperty('--pointer-x')
    tilt.current?.style.removeProperty('--pointer-y')
  }

  function movePointer(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType !== 'mouse' || !pointerMotion.current?.matches) return
    if (frame.current !== null) cancelAnimationFrame(frame.current)
    const { clientX, clientY, currentTarget } = event
    frame.current = requestAnimationFrame(() => {
      const rect = currentTarget.getBoundingClientRect()
      const x = Math.max(-.5, Math.min(.5, (clientX - rect.left) / rect.width - .5))
      const y = Math.max(-.5, Math.min(.5, (clientY - rect.top) / rect.height - .5))
      tilt.current?.style.setProperty('--pointer-x', String(x))
      tilt.current?.style.setProperty('--pointer-y', String(y))
      frame.current = null
    })
  }

  function toggleAmbient() {
    persist('portfolio-ambient', paused ? 'running' : 'paused')
    setPaused(!paused)
  }

  return <section className="hero-section" ref={sectionRef} aria-labelledby="hero-name">
    <div aria-hidden className="hero-atmosphere" data-running={visible && pageVisible && !paused} />
    <div className="hero wrap">
      <div className="hero-copy">
        <p className="eyebrow">{t.focus}</p>
        <h1 id="hero-name">César <span>Apcho<span className="hero-period">.</span></span></h1>
        <p className="hero-summary">{profile[lang]}</p>
        <div className="hero-actions">
          <a href="#proyectos" className="button primary">{t.explore}</a>
          <PdfLink lang={lang} />
        </div>
      </div>
      <div className="hero-stage">
        <div className="hero-visual" aria-hidden="true" onPointerMove={movePointer}
          onPointerLeave={resetPointer} onPointerCancel={resetPointer}>
          <div className="hero-drift">
            <div className="hero-tilt" ref={tilt}>
              <img src="/data-field.webp" alt="" width="1000" height="780" fetchPriority="high" />
            </div>
          </div>
        </div>
        <button type="button" className="motion-toggle" onClick={toggleAmbient}>
          {paused ? <Play size={16} aria-hidden /> : <Pause size={16} aria-hidden />}
          {paused ? t.resumeAmbient : t.pauseAmbient}
        </button>
      </div>
    </div>
  </section>
}

function Portfolio({ lang }: { lang: Language }) {
  const t = copy[lang]
  return <main id="contenido" tabIndex={-1}>
    <Hero lang={lang} />
    <Projects lang={lang} />
    <Skills lang={lang} />
    <Timeline lang={lang} />
    <div className="wrap proof-grid"><Certifications lang={lang} /><GitHubStats lang={lang} /></div>
    <Terminal lang={lang} />
    <section id="contacto" className="section wrap contact" aria-labelledby="contact-heading">
      <SectionTitle id="contact-heading">{t.contact}</SectionTitle>
      <p>{t.noEmail}</p>
      <a className="button quiet" href={github}><GithubLogo size={20} aria-hidden />@Cesarapcho</a>
    </section>
  </main>
}

function App() {
  const [lang, setLang] = useState<Language>(() => {
    const url = new URLSearchParams(location.search).get('lang')
    return url === 'en' || (!url && preference('portfolio-lang') === 'en') ? 'en' : 'es'
  })
  const [theme, setTheme] = useState<Theme>(() => preference('portfolio-theme') === 'light' ? 'light' : 'dark')
  const [recruiter, setRecruiter] = useState(() => new URLSearchParams(location.search).get('view') === 'cv')
  const [menu, setMenu] = useState(false)
  const t = copy[lang]

  useEffect(() => {
    document.documentElement.lang = lang
    document.title = 'César Apcho | ' + t.focus
    persist('portfolio-lang', lang)
  }, [lang, t.focus])

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    persist('portfolio-theme', theme)
  }, [theme])

  useEffect(() => {
    function syncLocation() {
      const params = new URLSearchParams(location.search)
      setRecruiter(params.get('view') === 'cv')
      setLang(params.get('lang') === 'en' ? 'en' : 'es')
    }
    window.addEventListener('popstate', syncLocation)
    return () => window.removeEventListener('popstate', syncLocation)
  }, [])

  function locationFor(nextLang: Language, asCv: boolean) {
    const url = new URL(location.href)
    url.searchParams.set('lang', nextLang)
    if (asCv) url.searchParams.set('view', 'cv')
    else url.searchParams.delete('view')
    return url
  }

  function changeLanguage() {
    const next = lang === 'es' ? 'en' : 'es'
    history.replaceState(null, '', locationFor(next, recruiter))
    setLang(next)
  }

  function goToView(next: boolean) {
    const url = locationFor(lang, next)
    url.hash = ''
    history.pushState(null, '', url)
    setRecruiter(next)
    setMenu(false)
    window.scrollTo({ top: 0, behavior: 'instant' })
    requestAnimationFrame(() => document.getElementById('contenido')?.focus())
  }

  return <>
    <a href="#contenido" className="skip">{t.skip}</a>
    <header className="topbar" id="inicio">
      <div className="wrap nav-shell">
        <a className="identity" href="#inicio" aria-label={'César Apcho · ' + t.home}
          onClick={(event) => { if (recruiter) { event.preventDefault(); goToView(false) } }}>
          <span className="monogram" aria-hidden>CA<span>.</span></span><span className="brand-name">César Apcho</span>
        </a>
        {!recruiter && <nav id="main-nav" aria-label={t.navigation} className={menu ? 'nav-links is-open' : 'nav-links'}>
          <a href="#proyectos" onClick={() => setMenu(false)}>{t.projects}</a>
          <a href="#habilidades" onClick={() => setMenu(false)}>{t.skills}</a>
          <a href="#trayectoria" onClick={() => setMenu(false)}>{t.timeline}</a>
          <a href="#contacto" onClick={() => setMenu(false)}>{t.contact}</a>
        </nav>}
        <div className="nav-tools">
          <button className="icon-button theme-button" type="button" aria-label={theme === 'dark' ? t.theme : t.dark}
            title={theme === 'dark' ? t.theme : t.dark} onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}>
            {theme === 'dark' ? <Sun size={21} aria-hidden /> : <Moon size={21} aria-hidden />}
          </button>
          <button className="icon-button lang-button" type="button" aria-label={t.language}
            title={t.language} onClick={changeLanguage}>{lang === 'es' ? 'EN' : 'ES'}</button>
          <button type="button" className="button recruiter-button" aria-label={recruiter ? t.portfolio : t.recruiter}
            title={recruiter ? t.portfolio : t.recruiter} onClick={() => goToView(!recruiter)}>
            <IdentificationCard size={20} aria-hidden /><span>{recruiter ? t.portfolio : t.recruiter}</span>
          </button>
          {!recruiter && <button className="icon-button menu-button" type="button" aria-label={t.menu}
            aria-expanded={menu} aria-controls="main-nav" onClick={() => setMenu(!menu)}><List size={22} aria-hidden /></button>}
        </div>
      </div>
    </header>
    {recruiter ? <Recruiter lang={lang} /> : <Portfolio lang={lang} />}
    <footer className="wrap footer">
      <span>© César Apcho</span>
      <div><a href={github}><GithubLogo size={19} aria-hidden />GitHub</a>
        <a href="#inicio">{t.back}</a></div>
    </footer>
  </>
}

createRoot(document.getElementById('root')!).render(<StrictMode><App /></StrictMode>)
