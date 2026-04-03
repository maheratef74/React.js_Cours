import React from 'react';
import './Gallery.css';

const Gallery = ({ images }) => {
  return (
    <section id="gallery" className="gallery-section section-padding">
      <div className="container">
        <div className="gallery-header">
          <h2 className="section-title gradient-text">Visual Showcase</h2>
          <p className="section-subtitle">A collection of premium visuals crafted for the modern web.</p>
        </div>
        <div className="gallery-grid">
          {images.map((img, index) => (
            <div key={index} className="gallery-card glass">
              <img src={img.url} alt={img.alt} className="gallery-image" />
              <div className="gallery-card-content">
                <span className="gallery-card-tag">{img.tag}</span>
                <h3 className="gallery-card-title">{img.title}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;
