import Entry from './Entry.jsx'
import { certificates, education, skills } from '../data.js'

export default function Background() {
  return (
    <>
      <section id="education">
        <h2>Education and certificates</h2>
        <ul>
          <Entry side={education.when} title={education.title}>
            <p>{education.text}</p>
          </Entry>
          {certificates.map((c) => (
            <Entry key={c.url} side={c.when} title={c.title}>
              <p>{c.text}</p>
              <a href={c.url} target="_blank" rel="noopener" aria-label={`View certificate: ${c.title}`}>
                View certificate
              </a>
            </Entry>
          ))}
        </ul>
      </section>
      <section id="skills">
        <h2>Skills</h2>
        <dl>
          {skills.map((s) => (
            <div className="entry" key={s.label}>
              <dt>{s.label}</dt>
              <dd>{s.text}</dd>
            </div>
          ))}
        </dl>
      </section>
    </>
  )
}
