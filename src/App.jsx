import React, { useState } from 'react'
import Home from './pages/Home'
import About from './pages/About'
import Projects from './pages/Projects'
import Contact from './pages/Contact'
import './index.css'

export default function App() {
  const [navOpen, setNavOpen] = useState(false)

  const closeNav = () => setNavOpen(false)

  return (
    <div className="app">
      <header className={`site-header ${navOpen ? 'open' : ''}`}>
        <div className="container" style={{ position: 'relative' }}>
          <a href="#home" className="brand">Your Name</a>

          {/* Hamburger for small screens */}
          <button
            className="hamburger"
            aria-label={navOpen ? 'Close navigation' : 'Open navigation'}
            aria-expanded={navOpen}
            onClick={() => setNavOpen(v => !v)}
          >
            <span className="bar" aria-hidden="true" />
            <span className="bar" aria-hidden="true" />
            <span className="bar" aria-hidden="true" />
          </button>

          <nav className={`nav ${navOpen ? 'open' : ''}`} aria-hidden={!navOpen && window.innerWidth < 700}>
            <a href="#projects" onClick={closeNav}>Projects</a>
            <a href="#about" onClick={closeNav}>About</a>
            <a href="#contact" onClick={closeNav}>Contact</a>
            <a className="resume-btn" href="/assets/resume-placeholder.txt" download onClick={closeNav}>Resume</a>
          </nav>
        </div>
      </header>

      <main>
        <Home />
        <Projects />
        <About />
        <Contact />
      </main>

      <footer className="site-footer">
        <div className="container">© {new Date().getFullYear()} Your Name — Built with React + Vite</div>
      </footer>
    </div>
  )
}
