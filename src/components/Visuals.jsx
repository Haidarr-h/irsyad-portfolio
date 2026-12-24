const range = (n) => Array.from({ length: n }, (_, i) => i)

export function People() {
  return (
    <div className="people" role="img" aria-label="Nine of ten positions filled">
      {range(10).map((i) => (
        <svg key={i} viewBox="0 0 24 52">
          <path d="M12 3a6 6 0 1 1 0 12 6 6 0 0 1 0-12zM3 27c0-6 4-9 9-9s9 3 9 9v22H3z" />
        </svg>
      ))}
    </div>
  )
}

// One lead box over two rows of seven divisions.
export function OrgChart() {
  const drops = range(7).map((i) => `M${21 + i * 42} 58V106`).join('')
  return (
    <div className="org" role="img" aria-label="Fourteen divisions in one structure">
      <svg viewBox="0 0 294 142">
        <path className="done" d={`M147 30V58M21 58H273${drops}`} />
        <rect className="given" x="125" y="6" width="44" height="26" />
        {[70, 112].map((y) =>
          range(7).map((i) => (
            <rect key={`${y}-${i}`} className="box" x={6 + i * 42} y={y} width="30" height="24" />
          )),
        )}
      </svg>
    </div>
  )
}
