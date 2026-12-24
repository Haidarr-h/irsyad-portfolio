import { certificates, experience } from '../data.js'

export default function Experience() {
  return (
    <section className="band exp" id="experience">
      <h2>Experience</h2>
      <ol>
        {experience.map((e) => (
          <li key={e.when}>
            <p className="when">{e.when}</p>
            <div>
              <h3>{e.role}</h3>
              <p className="at">{e.at}</p>
            </div>
            <p>{e.text}</p>
          </li>
        ))}
      </ol>
      <h2 className="certs">Certificates</h2>
      <div className="cards">
        {certificates.map((c) => (
          <a key={c.url} href={c.url} target="_blank" rel="noopener">
            <strong>{c.title}</strong>
            <span>{c.text}</span>
            <em>View certificate</em>
          </a>
        ))}
      </div>
    </section>
  )
}
