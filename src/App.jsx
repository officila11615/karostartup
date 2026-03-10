import React from 'react'
import './App.css'
import Hero from './components/Hero'
import About from './components/About'
import HowItWorks from './components/HowItWorks'
import WhoCanApply from './components/WhoCanApply'
import Investors from './components/Investors'
import FeaturedStartups from './components/FeaturedStartups'
import AboutKaroStartup from './components/AboutKaroStartup'
import CTA from './components/CTA'

function App() {
  return (
    <div className="app-container">
      <nav className="navbar">
        <div className="container nav-container">
          <div className="nav-logo">
            <span className="text-gradient">Karo Pitch</span>
          </div>
          <ul className="nav-links">
            <li><a href="#about" className="nav-link">About</a></li>
            <li><a href="#how" className="nav-link">How it Works</a></li>
            <li><a href="#startups" className="nav-link">Startups</a></li>
          </ul>
          <button className="btn btn-primary">Apply Now</button>
        </div>
      </nav>

      <main>
        <Hero />
        <About />
        <HowItWorks />
        <WhoCanApply />
        <Investors />
        <FeaturedStartups />
        <AboutKaroStartup />
        <CTA />
      </main>
      
      <footer style={{ padding: '2rem 0', textAlign: 'center', borderTop: '1px solid var(--glass-border)' }}>
        <p style={{ color: 'var(--text-secondary)' }}>© {new Date().getFullYear()} KaroStartup. All rights reserved.</p>
      </footer>
    </div>
  )
}

export default App
