# GiftGenie — Sprint 2 & Sprint 3 (Backend Middleware, Auth Integration & Dashboard)

Implementation of **GiftGenie – Personalized Gift Recommendation & Management Platform**, built with Express + PostgreSQL backend and Vite + React + Tailwind CSS frontend.

## Sprint 3 Features
1. **Connected Auth Flow**:
   - `frontend/src/api/client.js` & `auth.js` communicate with Express `/api/auth/*` using `credentials: "include"` (`httpOnly` JWT cookie).
   - `AuthProvider.jsx` & `useAuth.js` manage session state across `/register`, `/login`, `/dashboard`, and `Navbar.jsx`.
   - `GuestRoute.jsx` and `ProtectedRoute.jsx` guard auth and private routes.
2. **User Dashboard (`/dashboard`)**:
   - Displays the authenticated user's **Name**, **Role**, and **Account Created Date & Time**, plus protected GiftGenie picks fetched from `/api/protected`.
