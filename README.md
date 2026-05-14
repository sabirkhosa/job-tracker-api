# Job Tracker API

Scalable Job Tracker REST API built with Node.js, Express, MongoDB, and JWT authentication with protected routes, pagination, filtering, search, centralized error handling, and secure user-specific CRUD operations.

---

# Installation & Setup

## 1. Clone Repository

```bash
git clone https://github.com/YOUR_USERNAME/job-tracker-api.git
```

## 2. Move into Folder

```bash
cd job-tracker-api
```

## 3. Install Dependencies

```bash
npm install
```

## 4. Create .env File

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
NODE_ENV=development
```

## 5. Run Server

```bash
npm run dev
```

---

# Features

* JWT Authentication
* HTTP-only Cookies
* Protected Routes
* User-specific CRUD Operations
* Pagination
* Search & Filter
* Global Error Handling
* Rate Limiting
* RESTful APIs
* MVC Architecture

---

# Tech Stack

## Backend

* Node.js
* Express.js

## Database

* MongoDB
* Mongoose ODM

## Security & Auth

* JWT
* bcryptjs
* cookie-parser
* helmet
* express-rate-limit
* cors

---

# Folder Structure

```txt
src/
├── config/
├── controllers/
├── middleware/
├── models/
├── routes/
├── utils/
├── app.js
└── server.js
```

---

# API Routes

## Auth Routes

```http
POST /api/auth/register
POST /api/auth/login
POST /api/auth/logout
GET  /api/auth/me
```

## Job Routes

```http
POST   /api/jobs
GET    /api/jobs
GET    /api/jobs/:id
PUT    /api/jobs/:id
DELETE /api/jobs/:id
```

---

# Query Features

## Pagination

```http
GET /api/jobs?page=1&limit=5
```

## Search

```http
GET /api/jobs?search=backend
```

## Filter

```http
GET /api/jobs?status=Interview
```

---


# Author

Sabir Hussain

GitHub: [https://github.com/sabirkhosa](https://github.com/sabirkhosa)
