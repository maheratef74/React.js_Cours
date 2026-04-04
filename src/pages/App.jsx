import React from 'react'
import '../styles/theme.css'
import './App.css'
import Navbar from '../components/Nav/Navbar'
import Footer from '../components/Footer/Footer'
import Hero from '../components/Hero/Hero'
import Gallery from '../components/Gallery/Gallery'

// Assets
import heroBg from '../assets/hero-bg.png'
import workspaceImg from '../assets/workspace.png'
import abstract3dImg from '../assets/abstract-3d.png'

function App() {
  const movies = [
    {
      id: 1,
      name: 'The Dark Knight',
      ticket: 50,
      price: 15,
      year: 2008,
      image: workspaceImg
    },
    {
      id: 2,
      name: 'Inception',
      ticket: 30,
      price: 12,
      year: 2010,
      image: abstract3dImg
    },
    {
      id: 3,
      name: 'Interstellar',
      ticket: 25,
      price: 14,
      year: 2014,
      image: workspaceImg
    },
    {
      id: 4,
      name: 'The Matrix',
      ticket: 40,
      price: 10,
      year: 1999,
      image: abstract3dImg
    }
  ]

  return (
    <div className="app-wrapper">
      <Navbar />
      <main>
        <Hero backgroundImage={heroBg} />
        
        <section id="features" className="section-padding">
          <div className="container" style={{ textAlign: 'center' }}>
            <h2 className="section-title gradient-text">Why Choose Lab Vite?</h2>
            <div className="features-grid">
              <div className="feature-card glass">
                <div className="feature-icon">⚡</div>
                <h3>Insane Speed</h3>
                <p>Powered by Vite for near-instant hot module replacement.</p>
              </div>
              <div className="feature-card glass">
                <div className="feature-icon">💎</div>
                <h3>Modern Design</h3>
                <p>Premium aesthetics right out of the box with glassmorphism.</p>
              </div>
              <div className="feature-card glass">
                <div className="feature-icon">🚀</div>
                <h3>Production Ready</h3>
                <p>Optimized builds that are ready for the world to see.</p>
              </div>
            </div>
          </div>
        </section>

        <Gallery movies={movies} />
      </main>
      <Footer />
    </div>
  )
}

export default App
