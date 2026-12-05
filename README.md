# 39-A-_web_aryanshah

Backend API project built with Node.js, Express 5, PostgreSQL (`pg`), JWT (`jsonwebtoken`), and `bcryptjs`.

## Features
- **Authentication** (`/api/auth`):
  - `POST /api/auth/register` — Register a new user with bcrypt password hashing
  - `POST /api/auth/login` — Login and set JWT `httpOnly` cookie
  - `GET /api/auth/me` — Get current authenticated user (protected)
  - `PUT /api/auth/change-password` — Change password after verifying current password (protected)
  - `POST /api/auth/logout` — Clear auth cookie
- **Health & Students** (`/api/health`, `/api/students`): Server health check and classroom CRUD endpoints.

## Folder Structure

```text
39-A-_web_aryanshah/
├── 0.0-Notes/
│   └── Notes.md
├── backend/
│   ├── .env.example
│   ├── package.json
│   ├── server.js
│   └── src/
│       ├── config/db.js
│       ├── controllers/
│       │   ├── authController.js
│       │   └── studentController.js
│       ├── data/studentData.js
│       ├── middleware/
│       │   ├── authMiddleware.js
│       │   ├── errorHandler.js
│       │   ├── logger.js
│       │   └── notFound.js
│       ├── models/userModel.js
│       ├── routes/
│       │   ├── authRoutes.js
│       │   └── studentRoute.js
│       ├── script/
│       │   ├── resetUser.js
│       │   └── showusers.js
│       └── utils/
│           ├── AppError.js
│           ├── token.js
│           └── validator.js
└── postman/
    ├── 39AWEB-Sprint1.postman_collection.json
    └── collections/39AWEB/
```

## Setup & Run

1. Install dependencies:
   ```bash
   cd backend
   npm install
   ```
2. Copy `.env.example` to `.env` and update PostgreSQL credentials and `JWT_SECRET`.
3. Start the server:
   ```bash
   npm run dev
   ```
4. Helper scripts:
   - View users in PostgreSQL: `npm run users:show`
   - Reset `users` table: `npm run users:reset`
