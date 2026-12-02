# 🎉 EventHive – Event Management & Booking API

A RESTful API built with **Node.js, Express.js, TypeScript, and PostgreSQL** that allows users to discover events, manage event listings, and book event tickets. EventHive supports role-based access control for attendees and organizers, secure authentication, and booking management.

## 🚀 Live Deployment

- **Live API:** https://eventhiveabushama.vercel.app
- **API Base URL:** `https://eventhiveabushama.vercel.app`
- **GitHub Repository:** https://github.com/abushamacd/L2B8_Assignment_2
- **Interview Video 1:** https://youtu.be/9rj8M2zX57o
- **Interview Video 2:** https://youtu.be/mtBoT_ex16A

## ✨ Features

### Authentication & Authorization

- User registration and login.
- Secure password hashing using bcrypt.
- JWT-based authentication.
- Role-based access control.
- Two user roles: `attendee` and `organizer`.

### Event Management

- Create new events (organizers only).
- Retrieve all events.
- Retrieve a single event by ID.
- Update event information (organizers only).
- Delete events (organizers only).

### Booking Management

- Book tickets for available events.
- View personal booking history.
- Cancel bookings.
- Automatically calculate booking prices.
- Track available seats.

### Additional Features

- Zod validation.
- Centralized error handling.
- Modular pattern architecture.

## 🛠️ Technology Stack

| Technology   | Purpose                   |
| ------------ | ------------------------- |
| Node.js      | JavaScript runtime        |
| Express.js 5 | Backend framework         |
| TypeScript   | Type safety               |
| PostgreSQL   | Relational database       |
| pg           | PostgreSQL client         |
| JWT          | Authentication            |
| bcryptjs     | Password hashing          |
| Zod          | Request validation        |
| dotenv       | Environment configuration |
| tsup         | TypeScript build tool     |
| tsx          | Development server        |

## 📁 Project Structure

```text
L2B8_Assignment_2/
│
├── src/
│   ├── config/
│   │   ├── db.ts
│   │   └── env.ts
│   │
│   ├── enums/
│   │
│   ├── middleware/
│   │   ├── auth.ts
│   │   ├── globalErrorHandler.ts
│   │   └── reqValidetor.ts
│   │
│   ├── modules/
│   │   ├── auth/
│   │   ├── event/
│   │   └── booking/
│   │
│   ├── routes/
│   │   └── index.ts
│   │
│   ├── utils/
│   │
│   ├── app.ts
│   └── server.ts
│
├── .env.example
├── .gitignore
├── package.json
├── tsconfig.json
├── tsup.config.ts
└── vercel.json
```

## ⚙️ Installation & Setup

### Prerequisites

Make sure you have installed:

- [Node.js](https://nodejs.org/) (LTS recommended)
- [PostgreSQL](https://www.postgresql.org/)
- npm

### 1. Clone the Repository

```bash
git clone https://github.com/abushamacd/L2B8_Assignment_2.git
```

### 2. Navigate to the Project Directory

```bash
cd L2B8_Assignment_2
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env` file in the root directory.

```env
NODE_ENV=development
PORT=5000
DATABASE_URL=your_prostgres_database_url
JWT_SECRET=your_super_secret_jwt_key
```

The application automatically initializes the required database tables when the server starts.

### 6. Start the Development Server

```bash
npm run dev
```

The server will run at:

```text
http://localhost:5000
```

Test the server:

```http
GET /
```

Expected response:

```json
{
  "success": true,
  "message": "+++ 🎉 EventHive Running Successfully +++",
  "data": null
}
```

### 7. Build for Production

```bash
npm run build
```

Start the production server:

```bash
npm start
```

# 📚 API Documentation

## Base URL

```text
https://eventhiveabushama.vercel.app
```

For production, replace the local URL with your deployed API URL.

## Authentication

Protected endpoints require a valid JWT token.

Include the token in the request header:

```http
Authorization: Bearer your_jwt_token
```

## 1. Authentication APIs

Base path: `/api/v1/auth`

### Register a User

**Endpoint:** `POST /api/v1/auth/signup`

Registers a new attendee or organizer.

**Request Body:**

```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "role": "attendee"
}
```

### Login a User

**Endpoint:** `POST /api/v1/auth/login`

Authenticates a registered user and provides authentication credentials.

**Request Body:**

```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

## 2. Event APIs

Base path: `/api/v1/events`

### Create an Event

**Endpoint:** `POST /api/v1/events`

**Access:** Organizer only.

Creates a new event.

**Request Headers:**

```http
Authorization: Bearer your_jwt_token
```

**Request Body:**

```json
{
  "title": "Tech Conference 2026",
  "description": "A conference for technology enthusiasts.",
  "category": "Technology",
  "date": "2026-12-25T10:00:00.000Z",
  "location": "Dhaka, Bangladesh",
  "total_seats": 200,
  "price": 500
}
```

**Validation Rules:**

- Total seats must be greater than zero.
- Price cannot be negative.
- Price supports up to two decimal places.
- Available seats are initialized by the application.

### Get All Events

**Endpoint:** `GET /api/v1/events`

**Access:** Public.

Retrieves all available events.

### Get a Single Event

**Endpoint:** `GET /api/v1/events/:id`

**Access:** Public.

Retrieves event details using event ID.

**Example:**

```http
GET /api/v1/events/1
```

### Update an Event

**Endpoint:** `PATCH /api/v1/events/:id`

**Access:** Organizer only.

Updates an existing event using event ID.

**Request Headers:**

```http
Authorization: Bearer your_jwt_token
```

**Request Body:**

Send the event fields you want to update.

### Delete an Event

**Endpoint:** `DELETE /api/v1/events/:id`

**Access:** Organizer only.

Deletes an event using event ID.

**Request Headers:**

```http
Authorization: Bearer your_jwt_token
```

## 3. Booking APIs

Base path: `/api/v1/bookings`

### Create a Booking

**Endpoint:** `POST /api/v1/bookings`

**Access:** Authenticated users.

Books tickets for an event.

**Request Headers:**

```http
Authorization: Bearer your_jwt_token
```

**Request Body:**

```json
{
  "event_id": 1,
  "tickets_booked": 2
}
```

**Validation Rules:**

- Event ID must be greater than zero.
- Ticket quantity must be greater than zero.
- Booking must respect event seat availability.

### Get My Bookings

**Endpoint:** `GET /api/v1/bookings`

**Access:** Authenticated users.

Retrieves the authenticated user's booking history.

**Request Headers:**

```http
Authorization: Bearer your_jwt_token
```

### Cancel a Booking

**Endpoint:** `PATCH /api/v1/bookings/:id/cancel`

**Access:** Authenticated users.

Cancels a booking using booking ID.

**Request Headers:**

```http
Authorization: Bearer your_jwt_token
```

**Example:**

```http
PATCH /api/v1/bookings/1/cancel
```

## 📌 API Endpoint Summary

| HTTP Method | Endpoint                      | Access        | Description           |
| ----------- | ----------------------------- | ------------- | --------------------- |
| GET         | `/`                           | Public        | Check API status      |
| POST        | `/api/v1/auth/signup`         | Public        | Register a user       |
| POST        | `/api/v1/auth/login`          | Public        | Login a user          |
| POST        | `/api/v1/events`              | Organizer     | Create an event       |
| GET         | `/api/v1/events`              | Public        | Get all events        |
| GET         | `/api/v1/events/:id`          | Public        | Get event details     |
| PATCH       | `/api/v1/events/:id`          | Organizer     | Update an event       |
| DELETE      | `/api/v1/events/:id`          | Organizer     | Delete an event       |
| POST        | `/api/v1/bookings`            | Authenticated | Create a booking      |
| GET         | `/api/v1/bookings`            | Authenticated | Get personal bookings |
| PATCH       | `/api/v1/bookings/:id/cancel` | Authenticated | Cancel a booking      |

## 🎥 Interview Video

- **Interview Video 1:** https://youtu.be/9rj8M2zX57o
- **Interview Video 2:** https://youtu.be/mtBoT_ex16A

## 👨‍💻 Author

**Abu Shama**

Full Stack Developer

- **GitHub:** [@abushamacd](https://github.com/abushamacd)
- **LinkedIn:** [Abu Shama](https://www.linkedin.com/in/abushamacd/)
- **Portfolio:** [www.imshama.com](https://www.imshama.com)
- **Email:** abushamacd@gmail.com

## 📄 License

This project is licensed under the ISC License.

---

⭐ If you find this project useful, consider giving it a star!
