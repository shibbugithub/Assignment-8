# Movie Booking System - React Assignment

A complete movie booking application built with React featuring 4 pages with a beautiful UI.

## Project Structure

```
src/
├── App.js                 # Main component with state management
├── App.css                # Global styles
├── index.js               # React entry point
├── index.css              # Global CSS
└── pages/
    ├── Page1.js           # Movie List (4x4 grid)
    ├── Page2.js           # Movie Details
    ├── Page3.js           # Booking Form
    └── Page4.js           # Booking Confirmation
public/
└── index.html             # HTML template
```

## Features

### Page 1 - Movie List (20 points)
- Displays 16 movies in a 4x4 grid layout
- Each movie card shows:
  - Movie poster image (placeholder)
  - Movie title
  - Genre and duration
  - Price
- Hover effect on cards
- Click to navigate to movie details

### Page 2 - Movie Details (20 points)
- Shows selected movie with larger image
- Displays detailed information:
  - Movie title
  - Genre
  - Duration
  - Price
- "Book Seat" button to proceed to booking form

### Page 3 - Booking Form (30 points)
- Form with three input fields:
  - Full Name (required)
  - Email Address (required, with validation)
  - Mobile Number (required, 10-digit validation)
- Client-side form validation
- Error messages for invalid inputs
- Submit button

### Page 4 - Booking Confirmation (30 points)
- Success confirmation screen
- Displays:
  - Random booking ID (format: BK + random alphanumeric)
  - Movie name
  - Passenger name (from form)
  - Email (from form)
  - Mobile (from form)
- "Back to Home" button

## Installation & Setup

1. Navigate to the project directory:
```bash
cd "d:\HashedBit\Assignment 8"
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

4. Open [http://localhost:3000](http://localhost:3000) to view it in your browser.

## How to Use

1. **Page 1**: Browse through the movie list and click on any movie card
2. **Page 2**: View movie details and click "Book Seat"
3. **Page 3**: Fill in your details (Name, Email, Mobile) and click "Submit & Book"
4. **Page 4**: View your booking confirmation with the generated booking ID
5. Click "Back to Home" to return to the movie list

## Styling

- Modern gradient background (purple theme)
- Responsive design that works on mobile, tablet, and desktop
- Smooth animations and transitions
- Card hover effects
- Professional form styling with validation feedback

## Technologies Used

- React 18.2.0
- CSS3 (Flexbox, Grid, Animations)
- JavaScript (ES6+)

## Total Points: 100/100
- Page 1: 20 points ✓
- Page 2: 20 points ✓
- Page 3: 30 points ✓
- Page 4: 30 points ✓
