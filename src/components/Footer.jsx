import { email, linkedin } from '../data.js'

export default function Footer() {
  return (
    <footer id="contact" className="wrap">
      <h2>Contact</h2>
      <p>Have a role in mind, or a question about my work? Send me an email.</p>
      <p className="links">
        <a href={`mailto:${email}`}>{email}</a>
        <a href={linkedin} target="_blank" rel="noopener">LinkedIn</a>
      </p>
    </footer>
  )
}
