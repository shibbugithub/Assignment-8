import React, { useState } from 'react';
import './App.css';
import Page1 from './pages/Page1';
import Page2 from './pages/Page2';
import Page3 from './pages/Page3';
import Page4 from './pages/Page4';

function App() {
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [bookingData, setBookingData] = useState({
    name: '',
    email: '',
    mobile: '',
    bookingId: ''
  });

  const movies = [
    { id: 0, title: 'Avengers: Endgame', genre: 'Action', duration: '3h 1m', price: '₹500', image: process.env.PUBLIC_URL + '/images/Avengers.jpg' },
    { id: 1, title: 'Inception', genre: 'Sci-Fi', duration: '2h 28m', price: '₹400', image: process.env.PUBLIC_URL + '/images/Iception.jpg' },
    { id: 2, title: 'The Dark Knight', genre: 'Crime', duration: '2h 32m', price: '₹450', image: process.env.PUBLIC_URL + '/images/Dark Knight.jpg' },
    { id: 3, title: 'Interstellar', genre: 'Sci-Fi', duration: '2h 49m', price: '₹500', image: process.env.PUBLIC_URL + '/images/Interstellar.jpg' },
    { id: 4, title: 'Titanic', genre: 'Romance', duration: '3h 14m', price: '₹400', image: process.env.PUBLIC_URL + '/images/Titanic.jpg' },
    { id: 5, title: 'Avatar', genre: 'Sci-Fi', duration: '2h 42m', price: '₹500', image: process.env.PUBLIC_URL + '/images/Avtar.jpg' },
    { id: 6, title: 'Joker', genre: 'Crime', duration: '2h 2m', price: '₹350', image: process.env.PUBLIC_URL + '/images/Joker.jpg' },
    { id: 7, title: 'Parasite', genre: 'Thriller', duration: '2h 12m', price: '₹400', image: process.env.PUBLIC_URL + '/images/Parasite.jpg' },
    { id: 8, title: 'Gladiator', genre: 'Action', duration: '2h 35m', price: '₹450', image: process.env.PUBLIC_URL + '/images/Gladiater.jpg' },
    { id: 9, title: 'The Matrix', genre: 'Sci-Fi', duration: '2h 16m', price: '₹400', image: process.env.PUBLIC_URL + '/images/Matrix.jpg' },
    { id: 10, title: 'Pulp Fiction', genre: 'Crime', duration: '2h 34m', price: '₹350', image: process.env.PUBLIC_URL + '/images/Pulp fiction.jpg' },
    { id: 11, title: 'Oppenheimer', genre: 'Biography', duration: '3h 0m', price: '₹500', image: process.env.PUBLIC_URL + '/images/Openheimmwr.jpg' },
    { id: 12, title: 'Barbie', genre: 'Comedy', duration: '1h 54m', price: '₹350', image: process.env.PUBLIC_URL + '/images/Barbie.jpg' },
    { id: 13, title: 'Dune: Part Two', genre: 'Sci-Fi', duration: '2h 46m', price: '₹500', image: process.env.PUBLIC_URL + '/images/Dune.jpg' },
    { id: 14, title: 'Gravity', genre: 'Sci-Fi', duration: '1h 31m', price: '₹400', image: process.env.PUBLIC_URL + '/images/gravity.jpg' },
    { id: 15, title: 'The Shawshank Redemption', genre: 'Drama', duration: '2h 22m', price: '₹350', image: process.env.PUBLIC_URL + '/images/Shawshank.jpg' }
  ];

  const goToMovieDetails = (movieId) => {
    setSelectedMovie(movies[movieId]);
    setCurrentPage(2);
  };

  const goToBookingForm = () => {
    setCurrentPage(3);
  };

  const goToConfirmation = (name, email, mobile) => {
    const bookingId = 'BK' + Math.random().toString(36).substr(2, 9).toUpperCase();
    setBookingData({
      name,
      email,
      mobile,
      bookingId
    });
    setCurrentPage(4);
  };

  const goToPage1 = () => {
    setCurrentPage(1);
    setSelectedMovie(null);
  };

  return (
    <div className="App">
      {currentPage === 1 && <Page1 movies={movies} onSelectMovie={goToMovieDetails} />}
      {currentPage === 2 && <Page2 movie={selectedMovie} onBookSeat={goToBookingForm} onBack={goToPage1} />}
      {currentPage === 3 && <Page3 movie={selectedMovie} onSubmit={goToConfirmation} onBack={() => setCurrentPage(2)} />}
      {currentPage === 4 && <Page4 movie={selectedMovie} bookingData={bookingData} onBackHome={goToPage1} />}
    </div>
  );
}

export default App;
