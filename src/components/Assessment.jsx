import { Fragment } from 'react'
import Drawing from './Drawing.jsx'
import { tests } from '../data.js'

export default function Assessment() {
  return (
    <section className="band assess" id="assessment">
      <span className="tree"><Drawing name="assessment" /></span>
      <div>
        <h2>Trained in psychological assessment</h2>
        <p className="lead">
          I studied psychology at Universitas Gunadarma and graduated with a GPA of 3.81 out of
          4.00. I learned to give and score psychological tests, write observation reports, and
          code interviews for qualitative research.
        </p>
        <dl>
          {tests.map((t) => (
            <Fragment key={t.label}>
              <dt>{t.label}</dt>
              <dd>{t.names.map((n) => <span key={n}>{n}</span>)}</dd>
            </Fragment>
          ))}
        </dl>
      </div>
    </section>
  )
}
