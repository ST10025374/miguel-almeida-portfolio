
import { useEffect, useState } from 'react'
import {
  ArrowRight,
  ArrowUpRight,
  BriefcaseBusiness,
  Code2,
  Download,
  ExternalLink,
  Github,
  Globe2,
  GraduationCap,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  X,
  Youtube,
  Phone,
} from 'lucide-react'

import { content, type Language } from './data/content'

export default function App() {
  const [lang, setLang] = useState<Language>('en')
  const [menuOpen, setMenuOpen] = useState(false)
  const [selectedProject, setSelectedProject] = useState<number | null>(null)

  const t = content[lang]
  const ids = ['about', 'experience', 'projects', 'skills', 'contact']

  const activeProject =
    selectedProject !== null ? t.projects[selectedProject] : null

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    setMenuOpen(false)
  }

  const closeProjectModal = () => {
    setSelectedProject(null)
  }

  useEffect(() => {
    if (selectedProject === null) return

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closeProjectModal()
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    document.body.style.overflow = 'hidden'

    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = ''
    }
  }, [selectedProject])

  return (
    <div className="site-shell">
      <header className="topbar">
        <a className="brand" href="#home" onClick={() => setMenuOpen(false)}>
          MA<span>.</span>
        </a>

        <nav className={menuOpen ? 'nav nav-open' : 'nav'}>
          {t.nav.map((item, i) => (
            <button key={item} onClick={() => scrollTo(ids[i])}>
              {item}
            </button>
          ))}
        </nav>

        <div className="topbar-actions">
          <button
            className="language-toggle"
            onClick={() => setLang(lang === 'en' ? 'pt' : 'en')}
          >
            <Globe2 size={15} />
            {lang === 'en' ? 'PT' : 'EN'}
          </button>

          <button
            className="menu-toggle"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation"
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-grid">
            <div className="hero-content">
              <div className="eyebrow">
                <span className="eyebrow-line" />
                {t.eyebrow}
              </div>

              <h1>
                {t.headline.split('\n').map((line, i) => (
                  <span key={i}>
                    {line}
                    {i === 0 && <br />}
                  </span>
                ))}
              </h1>

              <p className="hero-intro">{t.intro}</p>

              <div className="hero-actions">
                <button
                  className="btn btn-primary"
                  onClick={() => scrollTo('projects')}
                >
                  {t.cta}
                  <ArrowUpRight size={17} />
                </button>

                <button
                  className="btn btn-outline"
                  onClick={() => scrollTo('contact')}
                >
                  {t.contact}
                  <ArrowRight size={17} />
                </button>
              </div>

              <div className="hero-actions hero-cv-actions">
                <a
                  className="btn btn-outline"
                  href="/CV/CV_Miguel_Almeida_EN.pdf"
                  download="CV_Miguel_Almeida_EN.pdf"
                >
                  {t.cvEnglish}
                  <Download size={17} />
                </a>

                <a
                  className="btn btn-outline"
                  href="/CV/CV_Miguel_Almeida_PT.pdf"
                  download="CV_Miguel_Almeida_PT.pdf"
                >
                  {t.cvPortuguese}
                  <Download size={17} />
                </a>
              </div>

              <div className="hero-meta">
                <span>
                  <MapPin size={14} />
                  {t.location}
                </span>

                <span className="availability">
                  <span className="status-dot" />
                  {t.available}
                </span>
              </div>
            </div>

            <div className="hero-art">
              <div className="hero-orbit orbit-one" />
              <div className="hero-orbit orbit-two" />
              <div className="hero-orbit orbit-three" />

              <div className="hero-code-card">
                <div className="code-card-top">
                  <span />
                  <span />
                  <span />
                  <small>developer.ts</small>
                </div>

                <div className="code-content">
                  <p>
                    <span className="code-muted">01</span>{' '}
                    <span className="code-purple">const</span>{' '}
                    <span className="code-blue">developer</span> = {'{'}
                  </p>
                  <p>
                    <span className="code-muted">02</span> &nbsp;name:{' '}
                    <span className="code-green">'Miguel Almeida'</span>,
                  </p>
                  <p>
                    <span className="code-muted">03</span> &nbsp;focus:{' '}
                    <span className="code-green">'Technology'</span>,
                  </p>
                  <p>
                    <span className="code-muted">04</span> &nbsp;mindset:{' '}
                    <span className="code-green">'Build & Deliver'</span>,
                  </p>
                  <p>
                    <span className="code-muted">05</span> &nbsp;location:{' '}
                    <span className="code-green">'Angola'</span>
                  </p>
                  <p>
                    <span className="code-muted">06</span> {'}'}
                  </p>
                </div>

                <div className="code-card-footer">
                  <span>
                    <span className="status-dot" />
                    Available for opportunities
                  </span>
                  <span>TypeScript</span>
                </div>
              </div>

              <div className="floating-label label-top">
                <Code2 size={15} />
                <span>Full-Stack Development</span>
              </div>

              <div className="floating-label label-bottom">
                <BriefcaseBusiness size={15} />
                <span>IT Implementation & PMO</span>
              </div>

              <div className="hero-glow" />
            </div>
          </div>
        </section>

        <section className="section about-section" id="about">
          <div className="section-wrap">
            <div className="section-heading">
              <span className="section-index">01 / {t.aboutLabel}</span>
              <h2>{t.aboutTitle}</h2>
            </div>

            <div className="about-grid">
              <div className="about-copy">
                <p>{t.aboutText}</p>
                <p>{t.aboutText2}</p>
              </div>

              <div className="focus-panel">
                <span className="panel-label">{t.focusTitle}</span>

                {t.focus.map((item, i) => (
                  <div className="focus-item" key={item.title}>
                    <span className="focus-number">0{i + 1}</span>
                    <div>
                      <h3>{item.title}</h3>
                      <p>{item.text}</p>
                    </div>
                    <ArrowUpRight size={17} />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="section experience-section" id="experience">
          <div className="section-wrap">
            <div className="section-heading">
              <span className="section-index">02 / {t.experienceLabel}</span>
              <h2>{t.experienceTitle}</h2>
            </div>

            <div className="timeline">
              {t.experience.map((item, i) => (
                <article className="timeline-item" key={`${item.role}-${i}`}>
                  <div className="timeline-marker">
                    <span />
                  </div>

                  <div className="timeline-date">{item.date}</div>

                  <div className="timeline-content">
                    <div className="timeline-title-row">
                      <div>
                        <h3>{item.role}</h3>
                        <span className="timeline-company">
                          {item.company} · {item.location}
                        </span>
                      </div>
                    </div>

                    <p className="timeline-description">
                      {item.description}
                    </p>

                    <ul>
                      {item.bullets.map((bullet) => (
                        <li key={bullet}>{bullet}</li>
                      ))}
                    </ul>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section projects-section" id="projects">
          <div className="section-wrap">
            <div className="section-heading">
              <span className="section-index">03 / {t.projectsLabel}</span>
              <h2>{t.projectsTitle}</h2>
              <p className="section-subtitle">{t.projectsSubtitle}</p>
            </div>

            <div className="project-grid">
              {t.projects.map((project, i) => (
                <article className="project-card" key={project.name}>
                  <a
                    className={`project-visual visual-${i + 1}`}
                    href={project.url}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`${project.name} - Visit project`}
                  >
                    <img
                      src={project.image}
                      alt={`${project.name} website screenshot`}
                      loading="lazy"
                    />

                    <span className="visual-index">0{i + 1}</span>
                    <span className="visual-tag">{project.tag}</span>

                    <span className="visual-open">
                      <ExternalLink size={18} />
                    </span>
                  </a>

                  <div className="project-body">
                    <span className="project-type">{project.type}</span>
                    <h3>{project.name}</h3>
                    <p>{project.desc}</p>

                    <div className="project-role">
                      <span>{t.roleLabel}</span>
                      <strong>{project.role}</strong>
                    </div>

                    <div className="project-actions">
                      <button
                        className="project-more"
                        onClick={() => setSelectedProject(i)}
                      >
                        {t.moreInfo}
                        <ArrowRight size={15} />
                      </button>

                      <a
                        className="project-link"
                        href={project.url}
                        target="_blank"
                        rel="noreferrer"
                      >
                        {t.openProject}
                        <ArrowUpRight size={16} />
                      </a>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section skills-section" id="skills">
          <div className="section-wrap">
            <div className="section-heading">
              <span className="section-index">04 / {t.skillsLabel}</span>
              <h2>{t.skillsTitle}</h2>
            </div>

            <div className="skills-grid">
              {t.skillGroups.map((group, i) => (
                <div className="skill-card" key={group.title}>
                  <span className="skill-number">0{i + 1}</span>
                  <h3>{group.title}</h3>

                  <div className="skill-tags">
                    {group.skills.map((skill) => (
                      <span key={skill}>{skill}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div className="education-languages">
              <div className="education-block">
                <div className="subsection-title">
                  <GraduationCap size={19} />
                  <h3>{t.educationTitle}</h3>
                </div>

                {t.education.map((item) => (
                  <div className="education-item" key={item.qualification}>
                    <span className="education-date">{item.date}</span>
                    <h4>{item.qualification}</h4>
                    <p>
                      {item.institution} · {item.location}
                    </p>
                  </div>
                ))}
              </div>

              <div className="languages-block">
                <div className="subsection-title">
                  <Globe2 size={19} />
                  <h3>{t.languagesTitle}</h3>
                </div>

                {t.languages.map((item) => (
                  <div className="language-item" key={item.name}>
                    <strong>{item.name}</strong>
                    <span>{item.level}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="section contact-section" id="contact">
          <div className="section-wrap contact-wrap">
            <span className="section-index">
              05 / {lang === 'en' ? 'CONTACT' : 'CONTACTO'}
            </span>

            <h2>{t.contactTitle}</h2>
            <p>{t.contactSub}</p>

            <a
              className="btn btn-primary contact-cta"
              href="mailto:mlcaalmeida@outlook.com"
            >
              {t.email}
              <Mail size={17} />
            </a>

            <div className="contact-details">
              <a href="tel:+244939853871">
                <Phone size={16} />
                {t.phoneLabel}: +244 939 853 871
              </a>

              <a
                href="https://wa.me/244939853871"
                target="_blank"
                rel="noreferrer"
              >
                <ExternalLink size={16} />
                {t.whatsappLabel}
              </a>
            </div>

            <div className="social-links">
              <a
                href="https://www.linkedin.com/in/almeida-miguel/"
                target="_blank"
                rel="noreferrer"
              >
                <Linkedin size={18} />
                LinkedIn
                <ArrowUpRight size={14} />
              </a>

              <a
                href="https://github.com/ST10025374"
                target="_blank"
                rel="noreferrer"
              >
                <Github size={18} />
                GitHub
                <ArrowUpRight size={14} />
              </a>

              <a
                href="https://youtube.com/@somewhereinadarkcornercoding?si=MFWDN5elW9lOM8Ny"
                target="_blank"
                rel="noreferrer"
              >
                <Youtube size={18} />
                YouTube
                <ArrowUpRight size={14} />
              </a>
            </div>
          </div>
        </section>
      </main>

      {activeProject && (
        <div
          className="project-modal-backdrop"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              closeProjectModal()
            }
          }}
        >
          <section
            className="project-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
          >
            <button
              className="modal-close"
              onClick={closeProjectModal}
              aria-label={t.close}
              title={t.close}
            >
              <X size={21} />
            </button>

            <div className="modal-visual">
              <img
                src={activeProject.image}
                alt={`${activeProject.name} project preview`}
              />

              <span className="modal-tag">{activeProject.tag}</span>
            </div>

            <div className="modal-content">
              <span className="modal-eyebrow">{t.caseStudy}</span>

              <h2 id="project-modal-title">{activeProject.name}</h2>

              <p className="modal-project-type">{activeProject.type}</p>

              <div className="modal-divider" />

              <div className="modal-detail">
                <h3>{t.challenge}</h3>
                <p>{activeProject.story}</p>
              </div>

              <div className="modal-detail">
                <h3>{t.contribution}</h3>
                <p>{activeProject.contribution}</p>
              </div>

              <div className="modal-detail">
                <h3>{t.technologies}</h3>

                <div className="modal-tech-list">
                  {activeProject.technologies.map((technology) => (
                    <span key={technology}>{technology}</span>
                  ))}
                </div>
              </div>

              <div className="modal-detail modal-outcome">
                <h3>{t.outcome}</h3>
                <p>{activeProject.outcome}</p>
              </div>

              <div className="modal-actions">
                <a
                  className="btn btn-primary"
                  href={activeProject.url}
                  target="_blank"
                  rel="noreferrer"
                >
                  {t.openProject}
                  <ExternalLink size={16} />
                </a>

                <button
                  className="btn btn-outline"
                  onClick={closeProjectModal}
                >
                  {t.close}
                  <X size={15} />
                </button>
              </div>
            </div>
          </section>
        </div>
      )}

      <footer className="footer">
        <a className="brand" href="#home">
          MA<span>.</span>
        </a>

        <p>{t.footer}</p>

        <span>© {new Date().getFullYear()} Miguel Almeida</span>
      </footer>
    </div>
  )
}
