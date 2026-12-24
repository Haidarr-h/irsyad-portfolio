import { useState } from 'react'
import Drawing from './Drawing.jsx'
import { email, squares } from '../data.js'

function Square({ id, label, delay }) {
  const [replays, setReplays] = useState(0)
  const onPointerEnter = (e) => {
    if (e.pointerType === 'mouse') setReplays((n) => n + 1)
  }
  return (
    <li>
      <a href={`#${id}`} onPointerEnter={onPointerEnter}>
        {/* A new key remounts the drawing, which restarts its animation. */}
        <span className="play" key={replays} style={{ '--d': replays ? '0s' : `${delay}s` }}>
          <Drawing name={id} />
        </span>
        {label}
      </a>
    </li>
  )
}

export default function Hero() {
  return (
    <section className="band hero">
      <div className="intro">
        <h1>Masagus M Irsyad Harits</h1>
        <p className="lead">
          I work in HR operations and recruitment. I run payroll for more than 200 people, and I
          came to it through a psychology degree and a lot of interviews.
        </p>
        <p className="actions">
          <a className="btn" href={`mailto:${email}`}>Email me</a>
          <a className="btn line" href="#work">See my work</a>
        </p>
      </div>
      <figure className="sheet">
        <ul>
          {squares.map((s, i) => (
            <Square key={s.id} {...s} delay={0.3 + i * 0.12} />
          ))}
        </ul>
        <figcaption>
          Drawing-completion tests give you a few marks and ask you to finish the picture. The
          black marks were given. The blue is my work.
        </figcaption>
      </figure>
    </section>
  )
}
