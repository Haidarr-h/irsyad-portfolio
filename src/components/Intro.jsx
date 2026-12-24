import photo from '../assets/irsyad.webp'
import { email, linkedin } from '../data.js'

export default function Intro() {
  return (
    <section className="intro">
      <div>
        <h1>Masagus M Irsyad Harits</h1>
        <p className="role">HR Operations and Recruitment</p>
        <p>
          I work in HR operations at PT Personel Alih Daya Tbk in Indonesia. I run payroll for more
          than 200 people, investigate fraud cases and supervise our Field Coordinators. I started
          there as a recruitment intern.
        </p>
        <p>
          I have a psychology degree and a BNSP certification in recruitment and selection. Besides
          interviewing candidates, I can administer and score psychological tests.
        </p>
        <p className="links">
          <a href={`mailto:${email}`}>Email</a>
          <a href={linkedin} target="_blank" rel="noopener">LinkedIn</a>
        </p>
      </div>
      <img src={photo} width="592" height="740" alt="Irsyad Harits" />
    </section>
  )
}
