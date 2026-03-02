import React from 'react';

function Page2({ movie, onBookSeat, onBack }) {
  if (!movie) {
    return <div>Loading...</div>;
  }

  return (
    <div>
      <header className="header">
        <button onClick={onBack} className="back-btn">← Back</button>
        <h1>Movie Details</h1>
      </header>

      <div className="movie-details-container">
        <div className="movie-details">
          <img src={movie.image} alt={movie.title} />
          <div className="details-info">
            <div>
              <h2>{movie.title}</h2>
              <p><strong>Genre:</strong> {movie.genre}</p>
              <p><strong>Duration:</strong> {movie.duration}</p>
              <p><strong>Price:</strong> {movie.price}</p>
              <p className="description">
                Experience an unforgettable cinematic journey with stunning visuals and engaging storyline.
              </p>
            </div>
            <button onClick={onBookSeat} className="book-btn">Book Seat</button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Page2;
