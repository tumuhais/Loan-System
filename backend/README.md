# Anso Loan Management System - Backend

A RESTful API backend for the Anso Loan Management System built with Express.js and SQLite.

## Features

- User authentication with JWT
- Borrower management
- Loan management
- Repayment tracking
- Dashboard statistics
- Error handling and validation

## Prerequisites

- Node.js (v18 or higher)
- npm or yarn

## Installation

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file based on `.env.example`:
```bash
cp .env.example .env
```

4. Update `.env` with your configuration:
```
PORT=5000
NODE_ENV=development
JWT_SECRET=your_super_secret_jwt_key_here
JWT_EXPIRY=7d
CORS_ORIGIN=http://localhost:3000
```

## Running the Server

### Development (with auto-reload)
```bash
npm run dev
```

### Production
```bash
npm start
```

The server will start on `http://localhost:5000`

## API Endpoints

### Authentication (`/api/auth`)
- `POST /register` - Register a new user
- `POST /login` - Login user
- `GET /me` - Get current user (requires auth)
- `POST /logout` - Logout (requires auth)

### Borrowers (`/api/borrowers`)
- `GET /` - Get all borrowers
- `GET /search?search=query` - Search borrowers
- `GET /:id` - Get borrower by ID
- `POST /` - Create new borrower
- `PUT /:id` - Update borrower
- `DELETE /:id` - Delete borrower

### Loans (`/api/loans`)
- `GET /` - Get all loans
- `GET /stats` - Get loan statistics
- `GET /borrower/:borrowerId` - Get loans by borrower
- `GET /:id` - Get loan by ID
- `POST /` - Create new loan
- `PUT /:id` - Update loan
- `DELETE /:id` - Delete loan

### Repayments (`/api/repayments`)
- `GET /` - Get all repayments
- `GET /stats` - Get repayment statistics
- `GET /loan/:loanId` - Get repayments by loan
- `GET /:id` - Get repayment by ID
- `POST /` - Create new repayment
- `PUT /:id` - Update repayment
- `DELETE /:id` - Delete repayment

## Project Structure

```
backend/
├── config/           # Configuration files
│   └── database.js   # SQLite database setup
├── controllers/      # Business logic
│   ├── authController.js
│   ├── borrowerController.js
│   ├── loanController.js
│   └── repaymentController.js
├── middleware/       # Express middleware
│   ├── auth.js       # JWT authentication
│   └── errorHandler.js
├── routes/           # API routes
│   ├── auth.js
│   ├── borrowers.js
│   ├── loans.js
│   └── repayments.js
├── utils/            # Utility functions
│   └── validators.js
├── .env.example      # Environment variables template
├── package.json      # Dependencies
├── server.js         # Main server file
└── README.md         # This file
```

## Database Schema

The SQLite database includes the following tables:

- **users**: User accounts for authentication
- **borrowers**: Information about loan borrowers
- **loans**: Loan records linked to borrowers
- **repayments**: Repayment records linked to loans

## Error Handling

The API returns appropriate HTTP status codes:

- `200` - Success
- `201` - Created
- `400` - Bad Request
- `401` - Unauthorized
- `404` - Not Found
- `409` - Conflict (e.g., duplicate entry)
- `500` - Server Error

## Development

To modify the API:

1. Edit controllers in `controllers/` folder
2. Update routes in `routes/` folder
3. Add new middleware in `middleware/` folder
4. Use validators from `utils/validators.js`

The server will auto-reload with `npm run dev` (nodemon required).

## Notes

- All timestamps are stored in UTC
- Passwords are hashed using bcryptjs
- Authentication uses JWT tokens with 7-day expiry
- Foreign key constraints are enabled for data integrity

## License

ISC
