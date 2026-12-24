import { drawings } from '../drawings.js'

// The markup comes from our own drawings.js, never from user input.
export default function Drawing({ name }) {
  const [given, done] = drawings[name]
  return (
    <svg viewBox="0 0 100 100" aria-hidden="true">
      <g className="given" dangerouslySetInnerHTML={{ __html: given }} />
      <g
        className="done"
        dangerouslySetInnerHTML={{ __html: done.replace(/<(path|circle)/g, '<$1 pathLength="1"') }}
      />
    </svg>
  )
}
