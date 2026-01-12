# Login Website

A simple full-stack login website built with Node.js/Express and vanilla JavaScript.

## Features

- User login page with email and password validation
- User registration page with password confirmation
- Responsive design with modern UI
- Backend API endpoints for login and registration
- Environment variable configuration

## Installation

1. Install dependencies:
```bash
npm install
```

2. Create `.env` file (already included with default settings)

3. Start the server:
```bash
npm start
```

For development with auto-reload:
```bash
npm run dev
```

## Usage

Open your browser and navigate to `http://localhost:3000`

- **Login Page**: Main page at `/`
- **Register Page**: Available at `/register`

## API Endpoints

### POST /api/login
Login with email and password.

**Request:**
```json
{
  "email": "user@example.com",
  "password": "password123"
}
```

### POST /api/register
Register a new user.

**Request:**
```json
{
  "email": "user@example.com",
  "password": "password123",
  "confirmPassword": "password123"
}
```

## File Structure

```
├── public/
│   ├── index.html          # Login page
│   ├── register.html       # Registration page
│   ├── styles.css          # Styling
│   └── script.js           # Frontend logic
├── src/
│   └── server.js           # Express server
├── .env                    # Environment variables
├── package.json            # Project dependencies
└── README.md              # This file
```

## Notes

- The current implementation has placeholder authentication logic
- Implement actual database storage and encryption for production use
- Add proper password hashing using bcryptjs
- Set up a database (MongoDB, PostgreSQL, etc.) for user management

## License

ISC
