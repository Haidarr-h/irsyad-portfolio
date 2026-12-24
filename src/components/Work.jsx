import Entry from './Entry.jsx'
import { projects } from '../data.js'

export default function Work() {
  return (
    <section id="work">
      <h2>Selected work</h2>
      <ul>
        {projects.map((p) => (
          <Entry key={p.id} id={p.id} side={p.year} title={p.title} at={p.at}>
            <p>{p.text}</p>
          </Entry>
        ))}
      </ul>
    </section>
  )
}
