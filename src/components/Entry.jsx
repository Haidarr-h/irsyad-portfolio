// One row: a quiet label on the left, the content on the right.
export default function Entry({ id, side, title, at, children }) {
  return (
    <li id={id} className="entry">
      <p className="side">{side}</p>
      <div>
        <h3>{title}</h3>
        {at && <p className="at">{at}</p>}
        {children}
      </div>
    </li>
  )
}
