import { useEffect } from 'react'
import Header from './components/Header.jsx'
import Intro from './components/Intro.jsx'
import Experience from './components/Experience.jsx'
import Background from './components/Background.jsx'
import Footer from './components/Footer.jsx'

export default function App() {
  // Sections don't exist yet when the browser first looks for the URL's #hash.
  useEffect(() => {
    const id = window.location.hash.slice(1)
    if (id) document.getElementById(id)?.scrollIntoView()
  }, [])

  return (
    <>
      <a className="skip" href="#experience">Skip to experience</a>
      <Header />
      <main id="top" className="wrap">
        <Intro />
        <Experience />
        <Background />
      </main>
      <Footer />
    </>
  )
}
