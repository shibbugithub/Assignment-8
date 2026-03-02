import React from 'react';

function Page1({ movies, onSelectMovie }) {
  return (
    <div>
      <header className="header">
        <h1>🎬 Movie Booking System</h1>
        <p>Select a movie to book your seats</p>
      </header>

      <div className="movies-grid">
        {movies.map((movie) => (
          <div 
            key={movie.id} 
            className="movie-card" 
            onClick={() => onSelectMovie(movie.id)}
          >
            <img src={movie.image} alt={movie.title} />
            <h3>{movie.title}</h3>
            <p>{movie.genre} | {movie.duration}</p>
            <p className="price">{movie.price}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Page1;
