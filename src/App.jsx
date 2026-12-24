import { useEffect } from 'react'
import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import Work from './components/Work.jsx'
import Assessment from './components/Assessment.jsx'
import Experience from './components/Experience.jsx'
import Contact from './components/Contact.jsx'

export default function App() {
  // Sections don't exist yet when the browser first looks for the URL's #hash.
  useEffect(() => {
    const id = window.location.hash.slice(1)
    if (id) document.getElementById(id)?.scrollIntoView()
  }, [])

  return (
    <>
      <a className="skip" href="#work">Skip to work</a>
      <Header />
      <main id="top">
        <Hero />
        <Work />
        <Assessment />
        <Experience />
      </main>
      <Contact />
    </>
  )
}
