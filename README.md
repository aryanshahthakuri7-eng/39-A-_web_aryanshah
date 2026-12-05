# 39-A-_web_aryanshah

Backend API project built with Node.js, Express 5, PostgreSQL (`pg`), JWT (`jsonwebtoken`), and `bcryptjs`, combining classroom Sprint 1 work with the GiftGenie REST API.

## Features
- **Authentication**: Register, Login (JWT `httpOnly` cookie), Current User (`/api/auth/me`), **Change Password** (`/api/auth/change-password`), Logout (`/api/auth/logout`), and Role-Based Access (`admin` / `student`).
- **GiftGenie Catalog & Rule-Based Engine**:
  - **Gifts** (`/api/gifts`): Explore with search & filters, 4-point rule-based recommendations (`/api/gifts/recommend`), side-by-side comparison (`/api/gifts/compare`), and Admin CRUD.
  - **Categories** (`/api/categories`) & **Occasions** (`/api/occasions`): Public read + Admin CRUD.
  - **Collections** (`/api/collections`): Authenticated user CRUD + add/remove gifts.
  - **Admin Dashboard** (`/api/admin/dashboard`): Summary counts.
- **Students CRUD** (`/api/students`): Classroom Express CRUD endpoints.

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
│       │   ├── categoryController.js
│       │   ├── collectionController.js
│       │   ├── giftController.js
│       │   ├── occasionController.js
│       │   └── studentController.js
│       ├── data/studentData.js
│       ├── middleware/
│       │   ├── authMiddleware.js
│       │   ├── errorHandler.js
│       │   ├── logger.js
│       │   └── notFound.js
│       ├── models/
│       │   ├── categoryModel.js
│       │   ├── collectionModel.js
│       │   ├── giftModel.js
│       │   ├── occasionModel.js
│       │   └── userModel.js
│       ├── routes/
│       │   ├── authRoutes.js
│       │   ├── categoryRoutes.js
│       │   ├── collectionRoutes.js
│       │   ├── giftRoutes.js
│       │   ├── occasionRoutes.js
│       │   └── studentRoute.js
│       ├── script/
│       │   ├── resetUser.js
│       │   ├── seedGiftGenie.js
│       │   └── showusers.js
│       └── utils/
│           ├── AppError.js
│           ├── recommender.js
│           ├── seedGiftGenie.js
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
3. Start the server (auto-creates PostgreSQL tables and seeds GiftGenie catalog + default admin `admin@giftgenie.com` / `Admin@123`):
   ```bash
   npm run dev
   ```
4. Helper scripts:
   - View users in PostgreSQL: `npm run users:show`
   - Reset `users` and `collections` tables: `npm run users:reset`
   - Seed GiftGenie catalog & admin manually: `npm run seed`
