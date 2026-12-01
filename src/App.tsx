import Rail from './components/Rail'
import { AboutView, ContactView, ExperienceView, ProjectsView } from './components/views'
import { site } from './data/content'
import { useHashView } from './hooks/useHashView'
import './App.css'

const VIEWS = [
  { id: 'projects', label: 'Projects' },
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
] as const

type ViewId = (typeof VIEWS)[number]['id']
const IDS = VIEWS.map((v) => v.id)

const PANELS: Record<ViewId, () => React.ReactNode> = {
  projects: ProjectsView,
  about: AboutView,
  experience: ExperienceView,
  contact: ContactView,
}

export default function App() {
  const [view, go] = useHashView<ViewId>(IDS, 'projects')
  const Panel = PANELS[view]

  return (
    <div className="frame">
      <Rail views={VIEWS} current={view} onSelect={go} />
      <main className="main">
        <section className="view" key={view}>
          <Panel />
        </section>
        <footer className="foot">
          © {new Date().getFullYear()} {site.name}
        </footer>
      </main>
    </div>
  )
}
