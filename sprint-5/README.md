# GiftGenie — Sprint 5 (File Uploads, Full User & Admin CRUDs, RBAC, Responsive UI)

Complete full-stack web application built with **React 19 + Vite + Tailwind CSS v4** (`frontend/`) and **Express 5 + PostgreSQL + Multer** (`backend/`).

## Sprint 5 Deliverables
1. **Classroom Frontend Architecture**:
   - `React.lazy()` + `Suspense` route code splitting in `App.jsx`
   - `RoleRoute.jsx`, `ProtectedRoute.jsx`, `GuestRoute.jsx`, and `Forbidden.jsx` (403)
   - `Profile.jsx`, `AvatarUploader.jsx`, `Avatar.jsx`, `HowItWorksPage.jsx`, `Contact.jsx`, `AdminUsers.jsx`, `Recipients.jsx`
2. **Profile Picture & File Uploading (`multer` + magic-byte signature verification)**:
   - **Normal Users**: Profile picture is **mandatory** during registration (`POST /api/auth/register`) and cannot be deleted without replacing (`DELETE /api/profile/avatar` blocked with `400`).
   - **Admins**: Profile picture is **optional** (`admin@giftgenie.com` / `Admin@123`, can upload or delete avatar freely).
   - **Admin Gift Image Upload**: Admins can upload gift images directly when creating/updating gifts (`POST /api/gifts`, `PUT /api/gifts/:id`, `PUT /api/gifts/:id/image`).
3. **User & Admin CRUD Systems**:
   - **User CRUDs**: Collections CRUD (`/collections`), Saved Recipients CRUD (`/recipients`), Profile & Avatar CRUD (`/profile`).
   - **Admin CRUDs (RBAC Protected)**: Gifts CRUD (`/admin/gifts`), Categories CRUD, Occasions CRUD, Users CRUD (`/admin/users`).
4. **Wide-Screen Responsive Layout & Imagery**:
   - Fluid `Container.jsx` (`max-w-[1440px] 2xl:max-w-[1600px]`) filling desktop and wide screens cleanly.
   - Real gift photography across Hero, Curated Gift Gallery, Explore, Recommendations, Gift Details, Compare, and Admin tables.
5. **Postman Collection**:
   - Complete API suite in `postman/GiftGenie-Sprint5.postman_collection.json` and `postman/collections/GiftGenie/`.
