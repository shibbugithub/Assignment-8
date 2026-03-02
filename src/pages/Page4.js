import React from 'react';

function Page4({ movie, bookingData, onBackHome }) {
  return (
    <div>
      <header className="header">
        <h1>Booking Confirmation</h1>
      </header>

      <div className="confirmation-container">
        <div className="confirmation-card">
          <div className="success-icon">✓</div>
          <h2>Booking Confirmed!</h2>

          <div className="booking-details">
            <div className="detail-row">
              <span className="label">Booking ID:</span>
              <span className="value">{bookingData.bookingId}</span>
            </div>
            <div className="detail-row">
              <span className="label">Movie:</span>
              <span className="value">{movie?.title}</span>
            </div>
            <div className="detail-row">
              <span className="label">Passenger Name:</span>
              <span className="value">{bookingData.name}</span>
            </div>
            <div className="detail-row">
              <span className="label">Email:</span>
              <span className="value">{bookingData.email}</span>
            </div>
            <div className="detail-row">
              <span className="label">Mobile:</span>
              <span className="value">{bookingData.mobile}</span>
            </div>
          </div>

          <button onClick={onBackHome} className="home-btn">Back to Home</button>
        </div>
      </div>
    </div>
  );
}

export default Page4;
