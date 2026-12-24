import Drawing from './Drawing.jsx'
import { OrgChart, People } from './Visuals.jsx'
import { projects } from '../data.js'

function WideProject({ id, title, at, text, figure, caption, visual, tone = '' }) {
  return (
    <article id={id} className={`wide ${tone}`}>
      <div>
        <h3>{title}</h3>
        <p className="at">{at}</p>
        <p>{text}</p>
      </div>
      <div className="result">
        {visual === 'org' && <OrgChart />}
        {figure && <p className="fig">{figure}</p>}
        <p>{caption}</p>
        {visual === 'people' && <People />}
      </div>
    </article>
  )
}

function Project({ id, title, at, text, figure, tone }) {
  return (
    <article id={id} className={tone}>
      <span className="art"><Drawing name={id} /></span>
      {figure && <p className="fig">{figure}</p>}
      <h3>{title}</h3>
      <p className="at">{at}</p>
      <p>{text}</p>
    </article>
  )
}

export default function Work() {
  return (
    <section className="band work" id="work">
      <h2>Selected work</h2>
      <div className="grid">
        {projects.map((p) =>
          p.visual ? <WideProject key={p.id} {...p} /> : <Project key={p.id} {...p} />,
        )}
      </div>
    </section>
  )
}
