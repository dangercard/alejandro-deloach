import { useEffect, useState } from 'react'
import { about, experience, projects, projectsPage, site, type Project } from '../data/content'
import { BRAND_ICONS } from './brandIcons'
import ProjectArt from './ProjectArt'

function Heading({ eyebrow, title, lede }: { eyebrow: string; title: string; lede?: string }) {
  return (
    <div>
      <p className="eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
      {lede && <p className="heading-lede">{lede}</p>}
    </div>
  )
}

/** Pixel portrait that turns into the original photo on hover (or tap, on touch screens). */
function Portrait() {
  const [showOriginal, setShowOriginal] = useState(false)

  if (!site.portrait) {
    return (
      <div className="portrait wood">
        <div>Your photo</div>
      </div>
    )
  }
  if (!site.portraitOriginal) {
    return (
      <div className="portrait wood">
        <img src={site.portrait} alt={site.name} />
      </div>
    )
  }
  return (
    <figure className="portrait-fig">
      <button
        type="button"
        className={`portrait wood swap${showOriginal ? ' is-original' : ''}`}
        aria-pressed={showOriginal}
        aria-label="Show the original photo"
        onClick={() => setShowOriginal((v) => !v)}
      >
        <span className="portrait-stack">
          <img src={site.portrait} alt={`${site.name}, pixel-art portrait`} aria-hidden={showOriginal} />
          <img className="original" src={site.portraitOriginal} alt={`${site.name}, original photo`} aria-hidden={!showOriginal} />
        </span>
      </button>
      <figcaption>
        Edited with <a href="https://pixelscape.app" target="_blank" rel="noreferrer">Pixelscape</a>. Hover or tap for the original.
      </figcaption>
    </figure>
  )
}

function ExtLink({ href, children, className = 'btn' }: { href: string; children: React.ReactNode; className?: string }) {
  const external = /^https?:\/\//.test(href)
  return (
    <a className={className} href={href} {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}>
      {children}
    </a>
  )
}

function ProjectDetail({ project }: { project: Project }) {
  return (
    <div className="detail">
      <div className="shot wood">
        <div className="shot-inner">
          {project.image ? (
            <img
              src={project.image}
              alt={`Screenshot of ${project.name}`}
              width={project.imageSize?.[0]}
              height={project.imageSize?.[1]}
              fetchPriority="high"
              decoding="async"
            />
          ) : (
            <ProjectArt kind={project.art} />
          )}
        </div>
      </div>
      <div className="detail-head">
        <h3>{project.name}</h3>
        {project.links.length > 0 && (
          <div className="links">
            {project.links.map((l) => (
              <ExtLink key={l.label} href={l.href}>
                {l.label} ↗
              </ExtLink>
            ))}
          </div>
        )}
      </div>
      <p>{project.description}</p>
      {(project.role || project.stack) && (
        <dl className="meta">
          {project.role && (
            <>
              <dt>Role</dt>
              <dd>{project.role}</dd>
            </>
          )}
          {project.stack && (
            <>
              <dt>Stack</dt>
              <dd>{project.stack}</dd>
            </>
          )}
        </dl>
      )}
    </div>
  )
}

/** Once the page is idle, fetch the other screenshots so switching projects shows them instantly. */
function usePreloadProjectImages() {
  useEffect(() => {
    const load = () => {
      for (const p of projects) {
        if (p.image) new Image().src = p.image
      }
    }
    if ('requestIdleCallback' in window) {
      const id = requestIdleCallback(load, { timeout: 2000 })
      return () => cancelIdleCallback(id)
    }
    const t = setTimeout(load, 500)
    return () => clearTimeout(t)
  }, [])
}

export function ProjectsView() {
  const [selected, setSelected] = useState(0)
  usePreloadProjectImages()
  if (projects.length === 1) {
    return (
      <>
        <Heading eyebrow="Projects" title={projectsPage.heading} lede={projectsPage.lede} />
        <div className="work single">
          <ProjectDetail project={projects[0]} />
        </div>
      </>
    )
  }
  return (
    <>
      <Heading eyebrow="Projects" title={projectsPage.heading} lede={projectsPage.lede} />
      <div className="work">
        <ul className="plist" role="listbox" aria-label="Projects">
          {projects.map((p, i) => (
            <li key={p.name}>
              <button role="option" aria-selected={i === selected} onClick={() => setSelected(i)}>
                <b>{p.name}</b>
                {p.year && <time>{p.year}</time>}
                <span>{p.summary}</span>
                {p.highlights && p.highlights.length > 0 && <small className="hl">{p.highlights.join(' · ')}</small>}
              </button>
            </li>
          ))}
        </ul>
        <ProjectDetail project={projects[selected]} />
      </div>
    </>
  )
}

export function AboutView() {
  return (
    <>
      <Heading eyebrow="About" title={about.heading} />
      <div className="about">
        <Portrait />
        <div>
          {about.paragraphs.filter(Boolean).map((p) => (
            <p key={p}>{p}</p>
          ))}
          <div className="skills">
            {about.skills.map((s) => (
              <span key={s}>{s}</span>
            ))}
          </div>
          {site.elsewhere.length > 0 && (
            <div className="elsewhere-block">
              <p className="eyebrow">Find me online</p>
              <ul className="socials">
                {site.elsewhere.map((l) => {
                  const icon = BRAND_ICONS[l.label.toLowerCase()]
                  return (
                    <li key={l.label}>
                      <a className="social" href={l.href} target="_blank" rel="noreferrer" aria-label={l.label} title={l.label}>
                        {icon ? (
                          <svg viewBox="0 0 24 24" aria-hidden="true">
                            <path d={icon} />
                          </svg>
                        ) : (
                          l.label
                        )}
                      </a>
                    </li>
                  )
                })}
              </ul>
            </div>
          )}
        </div>
      </div>
    </>
  )
}

export function ExperienceView() {
  return (
    <>
      <Heading eyebrow="Work experience" title="Where I've worked" />
      <ul className="xp">
        {experience.map((x) => (
          <li key={x.when + x.title}>
            <time>{x.when}</time>
            <div>
              <div className="xp-title">
                <b>{x.title}</b>
                {x.label && <span className="tag">{x.label}</span>}
              </div>
              <em>{x.org}</em>
              {x.text && <p>{x.text}</p>}
            </div>
          </li>
        ))}
      </ul>
      {site.resumeUrl && (
        <div className="links">
          <ExtLink href={site.resumeUrl} className="btn wood">
            Resume (PDF)
          </ExtLink>
        </div>
      )}
    </>
  )
}

export function ContactView() {
  const [copied, setCopied] = useState(false)
  const copy = () => {
    navigator.clipboard.writeText(site.email).then(
      () => {
        setCopied(true)
        setTimeout(() => setCopied(false), 1500)
      },
      () => {},
    )
  }
  return (
    <>
      <Heading eyebrow="Contact" title="Let's talk." />
      <div className="contact">
        <p className="lede">Best way to reach me is email. I usually reply within a day.</p>
        <div className="email">
          <a href={`mailto:${site.email}`}>
            <code>{site.email}</code>
          </a>
          <button className="btn" onClick={copy}>
            {copied ? 'Copied' : 'Copy'}
          </button>
        </div>
      </div>
    </>
  )
}
