# GiftGenie — Sprint 2 (Backend Middleware & React Frontend)

Sprint 2 implementation of **GiftGenie – Personalized Gift Recommendation & Management Platform**, structured using the class Express + PostgreSQL backend middleware architecture and Vite + React + Tailwind CSS frontend.

## Deliverables Covered
1. **Backend Middleware** (`backend/src/middleware/`):
   - `logger.js`: Logs every incoming HTTP method and route.
   - `authMiddleware.js`: `protect` (verifies `httpOnly` JWT cookie) and `requireAdmin` (role-based authorization).
   - `notFound.js`: Returns `404` JSON for unknown routes.
   - `errorHandler.js`: Centralized error handling for `AppError`, invalid JSON, and PostgreSQL errors.
2. **Frontend Folder Structure** (`frontend/src/`):
   - `components/layout/`: `Navbar`, `Footer`, `Container`, `Layout`
   - `components/ui/`: `Alert`, `Button`, `Card`, `Input`, `PasswordInput`
   - `components/auth/`: `AuthCard`
   - `components/landing/`: `Hero`, `Features`, `FeatureCard`, `HowItWorks`, `CallToAction`
   - `pages/`: `Home`, `Login`, `Register`, `TermsAndConditions`, `NotFound`
   - `utils/`: `validators.js`
3. **Frontend Pages**:
   - Landing Page (`/`)
   - Login Page (`/login`)
   - Register Page (`/register`)
   - Terms and Conditions Page (`/terms`)
