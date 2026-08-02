# 🎬 Movie Ticket Booking Backend

A backend application for a Movie Ticket Booking System built using 
**Node.js**, **Express.js**, **PostgreSQL**, and **Redis**. 
The project follows the **MVC (Model-View-Controller)** architecture and provides REST APIs for managing movies, 
shows, seat availability, seat locking, and ticket booking.

## 🚀 Features

- 🎥 Get Movies and Shows
- 💺 Get Available Seats
- 🔒 Lock Seats using Redis
- 🎟️ Book Tickets
- ❌ Cancel Booking
- ⚡ Redis Caching
- 🗄️ PostgreSQL Database
- 🏗️ MVC Architecture

## 🛠️ Tech Stack

- Node.js
- Express.js
- PostgreSQL
- Redis
- dotenv
- Git & GitHub


## 📂 Project Structure

```
Movie-Ticket-Backend
│
├── config
│   ├── db.js
│   └── redis.js
│
├── controllers
│
├── models
│
├── routes
│
├── node_modules
│
├── .env
├── .gitignore
├── package.json
├── package-lock.json
└── server.js
```


## ⚙️ Installation

### 1. Clone the Repository

```bash
git clone https://github.com/medharao024-ux/movie_ticket_booking_backend.git
```

### 2. Navigate to the Project

```bash
cd movie_ticket_booking_backend
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env` file in the project root.

```env
PORT=3000

DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=your_password
DB_NAME=movie_ticket_db

REDIS_URL=redis://127.0.0.1:6379
```

### 5. Start Redis

```bash
docker start redis
```

### 6. Run the Server

```bash
node server.js
```

---

## 📌 API Endpoints

### Get Movies and Shows

```
GET /movies
```

### Get Available Seats

```
GET /seats/:show_id
```

### Lock Seats

```
POST /seats/lock
```

Request Body

```json
{
  "show_id": 1,
  "seat_ids": [1, 2]
}
```

### Book Tickets

```
POST /booking
```

Request Body

```json
{
  "user_id": 1,
  "show_id": 1,
  "seat_ids": [1, 2]
}
```

### Cancel Booking

```
DELETE /booking/:booking_id
```

---

## 🗄️ Database Tables

- Movies
- Shows
- Seats
- Bookings

---

## 🔐 Redis Usage

- Cache movie and show data
- Cache seat availability
- Lock seats temporarily
- Automatically expire seat locks

---

## 📌 Architecture

This project follows the **MVC Architecture**.

- **Model** – Handles database operations.
- **View** – API responses in JSON format.
- **Controller** – Handles request and response logic.



GitHub: https://github.com/medharao024-ux
