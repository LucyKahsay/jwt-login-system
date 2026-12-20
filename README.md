# JWT Login System

A backend authentication system built with Node.js, Express.js, MongoDB, and JSON Web Tokens (JWT).

## Features

- User registration
- User login
- Password hashing using bcrypt
- JWT token generation
- Authentication middleware
- Protected routes

## Technologies Used

- Node.js
- Express.js
- MongoDB
- Mongoose
- bcryptjs
- JSON Web Token (JWT)
- dotenv

## API Endpoints

| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| POST | /api/auth/register | Register a new user | Public |
| POST | /api/auth/login | Login and receive a JWT | Public |
| GET | /api/users/profile | Get user profile | Protected |

## Installation

### 1. Clone the repository

```bash
git clone https://github.com/LucyKahsay/jwt-login-system.git
cd jwt-login-system
```

### 2. Install dependencies


npm install


### 3. Configure environment variables

Create a .env file in the root directory:

env
PORT=3000
MONGO_URI=mongodb://127.0.0.1:27017/jwt_login_system
JWT_SECRET=your_secret_key


### 4. Start the server


node server.js


The API will run at http://localhost:3000.