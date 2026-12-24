import Entry from './Entry.jsx'
import { experience } from '../data.js'

export default function Experience() {
  return (
    <section id="experience">
      <h2>Experience</h2>
      <ul>
        {experience.map((e) => (
          <Entry key={e.when} side={e.when} title={e.role} at={e.at}>
            <ul className="points">
              {e.points.map((point) => <li key={point}>{point}</li>)}
            </ul>
          </Entry>
        ))}
      </ul>
    </section>
  )
}
