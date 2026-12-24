import { email, linkedin } from '../data.js'

export default function Intro() {
  return (
    <section className="intro">
      <h1>Masagus M Irsyad Harits</h1>
      <p className="role">HR Operations and Recruitment</p>
      <p>
        I work in HR operations at PT Personel Alih Daya Tbk in Indonesia, where I run payroll for
        more than 200 people and look into workplace issues. Before that I recruited for the same
        company.
      </p>
      <p>
        I have a psychology degree and a BNSP certification in recruitment and selection, so I am
        comfortable on both sides of the job: reading people and keeping the records right.
      </p>
      <p className="links">
        <a href={`mailto:${email}`}>Email</a>
        <a href={linkedin} target="_blank" rel="noopener">LinkedIn</a>
      </p>
    </section>
  )
}
