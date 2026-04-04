import React, { useState } from 'react';
import './Gallery.css';

const Gallery = ({ movies }) => {
  const [movieTickets, setMovieTickets] = useState(
    movies.reduce((acc, movie) => {
      acc[movie.id] = movie.ticket;
      return acc;
    }, {})
  );

  const handleBuyTicket = (movieId) => {
    setMovieTickets(prev => ({
      ...prev,
      [movieId]: Math.max(0, prev[movieId] - 1)
    }));
  };

  return (
    <section id="gallery" className="gallery-section section-padding">
      <div className="container">
        <div className="gallery-header">
          <h2 className="section-title gradient-text">Movie Gallery</h2>
          <p className="section-subtitle">Discover amazing movies and book your tickets.</p>
        </div>
        <div className="gallery-grid">
          {movies.map((movie) => (
            <div key={movie.id} className="gallery-card glass">
              <img src={movie.image} alt={movie.name} className="gallery-image" />
              <div className="gallery-card-content">
                <span className="gallery-card-tag">{movie.year}</span>
                <h3 className="gallery-card-title">{movie.name}</h3>
                <p className="movie-price">${movie.price}</p>
                <div className="ticket-info">
                  <span className="ticket-count">Tickets: {movieTickets[movie.id]}</span>
                  <button
                    className={`buy-button ${
                      movieTickets[movie.id] === 0 ? 'sold-out' :
                      movieTickets[movie.id] < 10 ? 'low-stock' : ''
                    }`}
                    onClick={() => handleBuyTicket(movie.id)}
                    disabled={movieTickets[movie.id] === 0}
                  >
                    {movieTickets[movie.id] === 0 ? 'Sold Out' : 'Buy Ticket'}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;
