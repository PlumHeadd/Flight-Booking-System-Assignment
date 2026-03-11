# Flight Booking System

A full-stack flight booking application built with Node.js, Express, MongoDB, and React.

## Features

- User registration and login with JWT authentication
- Email verification using 6-digit code (via Mailtrap)
- Flight search with filters (from, to, date)
- Flight booking with seat availability check
- Booking history and cancellation
- Protected routes for authenticated users

## Tech Stack

- **Backend:** Node.js, Express, MongoDB (Mongoose), JWT, bcrypt, Mailtrap
- **Frontend:** React, React Router, Axios
- **Database:** MongoDB Atlas

## Project Structure

```
webapp/
├── backend/
│   ├── server.js            # Entry point
│   ├── middleware/auth.js    # JWT middleware
│   ├── models/              # Mongoose schemas (User, Flight, Booking)
│   ├── routes/              # API routes (auth, flights, bookings)
│   ├── seed.js              # Seed sample flights
│   └── .env                 # Environment variables
├── frontend/
│   └── src/
│       ├── App.js           # Router and Navbar
│       └── pages/           # React pages
└── FlightBookingSystem.postman_collection.json
```

## Setup and Run

### Prerequisites

- Node.js installed
- MongoDB Atlas account
- Mailtrap account

### Backend

```bash
cd backend
npm install
```

Create a `.env` file with:

```
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
MAILTRAP_TOKEN=your_mailtrap_api_token
PORT=5000
```

Seed the database with sample flights:

```bash
node seed.js
```

Start the server:

```bash
npm start
```

### Frontend

```bash
cd frontend
npm install
npm start
```

The app opens at http://localhost:3000

## API Endpoints

### Auth
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/auth/register | Register a new user |
| POST | /api/auth/verify | Verify email with code |
| POST | /api/auth/login | Login and get JWT token |

### Flights
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/flights | Create a flight |
| GET | /api/flights | Get all flights |
| GET | /api/flights/search | Search by from, to, date |
| GET | /api/flights/:id | Get a single flight |
| PUT | /api/flights/:id | Update a flight |
| DELETE | /api/flights/:id | Delete a flight |

### Bookings (requires JWT token)
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/bookings | Book a flight |
| GET | /api/bookings | Get user's bookings |
| PUT | /api/bookings/:id/cancel | Cancel a booking |

## Postman

Import `FlightBookingSystem.postman_collection.json` and `FlightBookingSystem.postman_environment.json` into Postman to test all endpoints.

## Team Members

- Member 1
- Member 2
