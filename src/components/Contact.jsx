import { email, linkedin } from '../data.js'

export default function Contact() {
  return (
    <footer className="band contact" id="contact">
      <h2>Hiring, or need someone who can?</h2>
      <a className="mail" href={`mailto:${email}`}>{email}</a>
      <p>
        <a href={linkedin} target="_blank" rel="noopener">LinkedIn</a>
        <a href="#top">Back to top</a>
      </p>
    </footer>
  )
}
