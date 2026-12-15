# GiftGenie — Personalized Gift Recommendation & Management Platform

Full-stack web application built with **React + Vite + Tailwind CSS** (`frontend/`) and **Express 5 + PostgreSQL** (`backend/`), featuring authentication, RBAC, rule-based gift recommendations, and full CRUD operations.

## Folder Structure

```text
giftgenie-sprint2/
├── backend/
│   ├── .env.example
│   ├── package.json
│   ├── server.js
│   └── src/
│       ├── config/          # db.js, initDb.js
│       ├── controllers/     # auth, gifts, categories, occasions, collections
│       ├── middleware/      # logger, authMiddleware (protect, authorizeRoles), notFound, errorHandler
│       ├── models/          # user, category, occasion, gift, collection models
│       ├── routes/          # authRoutes, giftRoutes, categoryRoutes, occasionRoutes, collectionRoutes
│       ├── scripts/         # resetUsers.js, showUsers.js
│       └── utils/           # AppError, token, validator, recommender, seedCatalog
├── frontend/
│   ├── .env.example
│   ├── package.json
│   └── src/
│       ├── api/             # client.js, auth.js, gifts.js, collections.js
│       ├── components/      # layout/, ui/, auth/, landing/
│       ├── context/         # AuthContext.js, AuthProvider.jsx
│       ├── hooks/           # useAuth.js
│       ├── pages/           # Home, Login, Register, TermsAndConditions, Dashboard,
│       │                    # Preferences, Recommendations, ExploreGifts, GiftDetails,
│       │                    # CompareGifts, Collections, AdminGifts, NotFound
│       ├── Routes/          # GuestRoute.jsx, ProtectedRoute.jsx, AdminRoute.jsx
│       └── utils/           # validators.js
└── postman/                 # Postman collection & requests
```

## Sprint 4 Highlights
1. **Frontend Pages**: Home, Login, Register, Terms & Conditions, Dashboard, Preferences, Recommendations, Explore Gifts, Gift Details, Compare Gifts, My Collections, and Admin CRUD Panel.
2. **Validation**: Strict client-side (`utils/validators.js`) and server-side (`utils/validator.js`) validation for login and registration.
3. **CRUD Operations**:
   - **Collections CRUD** (`/collections` + `/api/collections`): Authenticated users create, view, update, and delete personal collections and add/remove gifts.
   - **Gifts, Categories & Occasions CRUD** (`/admin/gifts` + `/api/gifts`, `/api/categories`, `/api/occasions`): Full Admin CRUD.
4. **RBAC (Role-Based Access Control)**:
   - Backend: `protect` + `authorizeRoles("admin")` blocks non-admin users with `403`.
   - Frontend: `ProtectedRoute` and `AdminRoute` block unauthorized routes cleanly.
   - Default Admin for testing: `admin@giftgenie.com` / `Admin@123`.
