# BookingApp — Airbnb Clone

A full-stack vacation rental booking application inspired by Airbnb, built with **React**, **Express**, and **MongoDB**.

Users can register, log in, browse listed places, view place details, and book stays — all through a clean, responsive UI styled with Tailwind CSS.

---

## Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Prerequisites](#prerequisites)
- [Getting Started](#getting-started)
- [API Endpoints](#api-endpoints)
- [Screenshots](#screenshots)
- [License](#license)

---

## Features

- **User Authentication** — Register & log in with hashed passwords (bcrypt).
- **Place Listings** — Browse all available rental places on the home page.
- **Place Details** — View title, address, photos, description, perks, pricing, and more.
- **Booking System** — Book a place by selecting check-in/check-out dates, number of guests, and contact info.
- **My Bookings** — View all your bookings and inspect individual booking details.
- **Cancel Booking** — Delete/cancel an existing booking.
- **Add New Place** — Hosts can list new places with photos, perks, and pricing.
- **Search** — Search context for filtering places.
- **Responsive UI** — Styled with Tailwind CSS for mobile and desktop.

---

## Tech Stack

| Layer      | Technology                                                  |
| ---------- | ----------------------------------------------------------- |
| Frontend   | React 19, React Router 7, Axios, Tailwind CSS 3, Vite 7    |
| Backend    | Express 5, Mongoose 8, bcryptjs, cors, image-downloader     |
| Database   | MongoDB (local — `mongodb://127.0.0.1:27017/airbnb`)       |
| Tooling    | Vite, ESLint, PostCSS, Autoprefixer, Nodemon                |

---

## Project Structure

```
BookingApp/
├── API/                    # Express backend
│   ├── index.js            # Server entry — routes & DB connection
│   ├── package.json
│   ├── models/
│   │   ├── User.js         # User schema (name, email, password)
│   │   ├── Place.js        # Place schema (title, address, photos, perks, price…)
│   │   └── Booking.js      # Booking schema (place, dates, guests, contact, price…)
│   └── uploads/            # Uploaded/downloaded images
│
├── client/                 # React frontend
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   ├── tailwind.config.js
│   └── src/
│       ├── App.jsx          # Route definitions
│       ├── Layout.jsx       # Shared layout with Header
│       ├── Header.jsx       # Navigation bar
│       ├── UserContext.jsx   # Auth context provider
│       ├── SearchContext.jsx # Search context provider
│       └── pages/
│           ├── IndexPage.jsx      # Home — all places
│           ├── LoginPage.jsx      # Login form
│           ├── RegisterPage.jsx   # Registration form
│           ├── AccountPage.jsx    # User profile
│           ├── PlacesPage.jsx     # Add/edit place form
│           ├── SecondPage.jsx     # User's listed places
│           ├── AnotherPage.jsx    # Single place detail (public)
│           ├── BookingWidget.jsx  # Booking form widget
│           ├── BookingPage.jsx    # Booking confirmation
│           ├── BookingsPage.jsx   # All bookings for a user
│           └── SingleBooking.jsx  # Single booking detail
│
└── README.md
```

---

## Prerequisites

- **Node.js** ≥ 18
- **MongoDB** running locally on the default port (`27017`)

---

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/GungunW-0903/BookingApp.git
cd BookingApp
```

### 2. Start the backend

```bash
cd API
npm install
npx nodemon index.js
```

The server will start on **http://localhost:8080**.

### 3. Start the frontend

```bash
cd client
npm install
npm run dev
```

Vite will start the dev server at **http://localhost:5173**.

### 4. Open in browser

Navigate to [http://localhost:5173](http://localhost:5173) to use the application.

---

## API Endpoints

| Method   | Endpoint                  | Description                        |
| -------- | ------------------------- | ---------------------------------- |
| `GET`    | `/`                       | Health check                       |
| `POST`   | `/api/register`           | Register a new user                |
| `POST`   | `/login`                  | Log in an existing user            |
| `POST`   | `/places`                 | Create a new place listing         |
| `GET`    | `/places`                 | Get all places                     |
| `GET`    | `/places/:id`             | Get a single place by ID           |
| `POST`   | `/bookings`               | Create a new booking               |
| `GET`    | `/showbookings/:name`     | Get all bookings for a user (name) |
| `GET`    | `/bookings/:id`           | Get a single booking by ID         |
| `DELETE` | `/bookings/:id`           | Cancel/delete a booking            |

---

## Data Models

### User
| Field    | Type   | Notes       |
| -------- | ------ | ----------- |
| name     | String |             |
| email    | String | Unique      |
| password | String | Hashed      |

### Place
| Field       | Type       | Notes                  |
| ----------- | ---------- | ---------------------- |
| owner       | ObjectId   | References User        |
| title       | String     |                        |
| address     | String     |                        |
| photos      | [String]   | Array of photo URLs    |
| description | String     |                        |
| perks       | [String]   |                        |
| extraInfo   | String     |                        |
| checkIn     | Number     | Check-in hour          |
| checkOut    | Number     | Check-out hour         |
| maxGuests   | Number     |                        |
| price       | Number     | Per night              |

### Booking
| Field          | Type     | Notes              |
| -------------- | -------- | ------------------ |
| place          | ObjectId | References Place   |
| photos         | [String] |                    |
| checkIn        | Date     |                    |
| checkOut       | Date     |                    |
| numberOfGuests | Number   |                    |
| name           | String   | Guest name         |
| phone          | String   |                    |
| price          | Number   |                    |
| title          | String   | Place title        |
| address        | String   | Place address      |

---

## License

This project is for educational purposes.