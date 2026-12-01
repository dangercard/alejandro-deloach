import { useState } from 'react'
import { about, experience, projects, site, type Project } from '../data/content'
import ProjectArt from './ProjectArt'

function Heading({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <div>
      <p className="eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
    </div>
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
          {project.image ? <img src={project.image} alt={`Screenshot of ${project.name}`} /> : <ProjectArt kind={project.art} />}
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

export function ProjectsView() {
  const [selected, setSelected] = useState(0)
  if (projects.length === 1) {
    return (
      <>
        <Heading eyebrow="Projects" title="Things I've built" />
        <div className="work single">
          <ProjectDetail project={projects[0]} />
        </div>
      </>
    )
  }
  return (
    <>
      <Heading eyebrow="Projects" title="Things I've built" />
      <div className="work">
        <ul className="plist" role="listbox" aria-label="Projects">
          {projects.map((p, i) => (
            <li key={p.name}>
              <button role="option" aria-selected={i === selected} onClick={() => setSelected(i)}>
                <b>{p.name}</b>
                {p.year && <time>{p.year}</time>}
                <span>{p.summary}</span>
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
        <div className="portrait wood">
          {site.portrait ? <img src={site.portrait} alt={site.name} /> : <div>Your photo</div>}
        </div>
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
              <dl className="elsewhere">
                {site.elsewhere.map((l) => (
                  <div key={l.label}>
                    <dt>{l.label}</dt>
                    <dd>
                      <ExtLink href={l.href} className="plain">
                        {l.href.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')}
                      </ExtLink>
                    </dd>
                  </div>
                ))}
              </dl>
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
              <b>{x.title}</b>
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
