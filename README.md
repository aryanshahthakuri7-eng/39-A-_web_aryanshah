# 39-A-_web_aryanshah

Full-stack web development project (Batch 39 Section A), including Express + PostgreSQL Authentication backend, Vite + React + Tailwind frontend, class notes, and Postman collection.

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
│       ├── config/
│       │   ├── db.js
│       │   └── initDb.js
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
│       ├── scripts/
│       │   ├── resetUsers.js
│       │   └── showUsers.js
│       └── utils/
│           ├── AppError.js
│           ├── token.js
│           └── validator.js
├── frontend/
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   └── src/
│       ├── App.jsx
│       ├── components/
│       ├── pages/
│       └── utils/
└── postman/
    ├── 39AWEB-Sprint1.postman_collection.json
    └── collections/39AWEB/
```

## Setup & Run

### Backend
1. `cd backend`
2. `npm install`
3. Copy `.env.example` to `.env` and fill in your PostgreSQL credentials and `JWT_SECRET`.
4. `npm run dev` (runs on `http://localhost:8000`)
5. Helper scripts: `npm run users:show`, `npm run users:reset`

### Frontend
1. `cd frontend`
2. `npm install`
3. `npm run dev` (runs on `http://localhost:5173`)
