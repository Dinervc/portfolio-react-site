import { useEffect, useState } from 'react'
import en from './content/en.portfolio.json'
import de from './content/de.portfolio.json'
import projects from './content/projects.json'
import './App.css'

const languages = { en, de }
const storageKey = 'portfolio-language'
const featured = projects.filter(project => project.image)
const archive = projects.filter(project => !project.image)
const interactiveSite = 'https://dinervc.ch/'

function initialLanguage() {
  try {
    const stored = localStorage.getItem(storageKey)
    if (Object.hasOwn(languages, stored)) return stored
  } catch {
    // The site still works without persistent storage.
  }
  return navigator.language.startsWith('de') ? 'de' : 'en'
}

function Project({ project, copy }) {
  const { name, description } = copy.projectCopy[project.id]
  return (
    <article id={project.id}>
      {project.image && (
        <img src={`/project-images/${project.image}`} width="800" height="500" alt="" loading="lazy" />
      )}
      <div className="details">
        <h3>{name}</h3>
        <p>{description}</p>
        <small>{[project.year, ...project.stack].filter(Boolean).join(' · ')}</small>
        {project.code && <a href={project.code}>{copy.source} ↗</a>}
        {project.id === 'motekit' && <a href={interactiveSite}>{copy.explore} ↗</a>}
      </div>
    </article>
  )
}

export default function App() {
  const [language, setLanguage] = useState(initialLanguage)
  const copy = languages[language]

  useEffect(() => {
    document.documentElement.lang = language
    document.title = `Adrian Petrovic · ${copy.role}`
    document.querySelector('meta[name="description"]').content = copy.intro
    try {
      localStorage.setItem(storageKey, language)
    } catch {
      // A storage restriction should only affect the next visit.
    }
  }, [language, copy])

  return (
    <>
      <header>
        <a className="name" href="#top">Adrian Petrovic</a>
        <nav>
          <a href="#work">{copy.work}</a>
          <a href="#contact">{copy.contact}</a>
        </nav>
        <div role="group" aria-label={copy.language}>
          {Object.keys(languages).map(code => (
            <button key={code} type="button" aria-pressed={language === code} onClick={() => setLanguage(code)}>
              {code.toUpperCase()}
            </button>
          ))}
        </div>
      </header>
      <main>
        <section className="hero">
          <div>
            <small>{copy.role} · {copy.location}</small>
            <h1>Adrian<br />Petrovic</h1>
            <p>{copy.intro}</p>
            <div className="actions">
              <a href="#work">{copy.selected} ↓</a>
              <a href="mailto:adrian@dinervc.ch">{copy.contact} ↗</a>
            </div>
          </div>
          <figure>
            <img src="/filament.jpg" width="1200" height="750" alt="" fetchPriority="high" />
            <figcaption><a href="#motekit">MoteKit / Lissajous ↘</a></figcaption>
          </figure>
        </section>
        <section id="work">
          <h2>{copy.selected}</h2>
          <div className="featured">
            {featured.map(project => <Project key={project.id} project={project} copy={copy} />)}
          </div>
          <div className="list">
            {archive.slice(0, 5).map(project => <Project key={project.id} project={project} copy={copy} />)}
            <details>
              <summary>{copy.more} ({archive.length - 5})</summary>
              {archive.slice(5).map(project => <Project key={project.id} project={project} copy={copy} />)}
            </details>
          </div>
        </section>
        <section className="about">
          <h2>{copy.about}</h2>
          <p>{copy.background}</p>
        </section>
      </main>
      <footer id="contact">
        <h2>{copy.contact}</h2>
        <a href="mailto:adrian@dinervc.ch">adrian@dinervc.ch ↗</a>
        <a href="https://github.com/Dinervc">GitHub ↗</a>
        <a href="https://www.linkedin.com/in/adrianpetrovic">LinkedIn ↗</a>
      </footer>
    </>
  )
}
