import React from 'react'
import './styles/theme.css'
import './App.css'
import Navbar from './layouts/Navbar'
import Footer from './layouts/Footer'
import Hero from './sections/Hero'
import Gallery from './sections/Gallery'

// Assets
import heroBg from './assets/hero-bg.png'
import workspaceImg from './assets/workspace.png'
import abstract3dImg from './assets/abstract-3d.png'

function App() {
  const galleryImages = [
    {
      url: workspaceImg,
      alt: 'Modern Workspace',
      tag: 'Productivity',
      title: 'Minimalist Focus'
    },
    {
      url: abstract3dImg,
      alt: 'Abstract 3D Art',
      tag: 'Creative',
      title: 'Digital Dimension'
    },
    {
      url: workspaceImg, // Reusing for demo if needed, or I'll generate one more
      alt: 'Tech Setup',
      tag: 'Performance',
      title: 'Ultra Fast Workflow'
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

        <Gallery images={galleryImages} />
      </main>
      <Footer />
    </div>
  )
}

export default App
