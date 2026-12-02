import { site } from '../data/content'

type Props<T extends string> = {
  views: readonly { id: T; label: string }[]
  current: T
  onSelect: (id: T) => void
}

export default function Rail<T extends string>({ views, current, onSelect }: Props<T>) {
  return (
    <aside className="rail">
      <header>
        <h1 className="name">
          {site.name.split(' ').map((word, i) => (
            <span key={i}>{word} </span>
          ))}
        </h1>
        <p className="role">{site.role}</p>
        <p className="intro">{site.intro}</p>
      </header>
      <nav aria-label="Sections">
        {views.map((v) => (
          <a
            key={v.id}
            href={`#${v.id}`}
            aria-current={v.id === current ? 'page' : undefined}
            onClick={(e) => {
              e.preventDefault()
              onSelect(v.id)
            }}
          >
            {v.label}
          </a>
        ))}
      </nav>
      <div className="rail-foot">
        <div className="avail">
          <i />
          {site.availability}
        </div>
        <div>{site.location}</div>
      </div>
    </aside>
  )
}
