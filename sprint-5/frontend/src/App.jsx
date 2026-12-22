import { lazy, Suspense } from "react";
import { Routes, Route } from "react-router-dom";
import Layout from "./components/layout/Layout";
import GuestRoute from "./Routes/GuestRoute";
import ProtectedRoute from "./Routes/ProtectedRoute";
import RoleRoute from "./Routes/RoleRoute";

const Home = lazy(() => import("./pages/Home"));
const HowItWorksPage = lazy(() => import("./pages/HowItWorksPage"));
const Contact = lazy(() => import("./pages/Contact"));
const TermsAndConditions = lazy(() => import("./pages/TermsAndConditions"));
const Login = lazy(() => import("./pages/Login"));
const Register = lazy(() => import("./pages/Register"));
const Dashboard = lazy(() => import("./pages/Dashboard"));
const Profile = lazy(() => import("./pages/Profile"));
const Preferences = lazy(() => import("./pages/Preferences"));
const Recommendations = lazy(() => import("./pages/Recommendations"));
const ExploreGifts = lazy(() => import("./pages/ExploreGifts"));
const GiftDetails = lazy(() => import("./pages/GiftDetails"));
const CompareGifts = lazy(() => import("./pages/CompareGifts"));
const Collections = lazy(() => import("./pages/Collections"));
const Recipients = lazy(() => import("./pages/Recipients"));
const AdminGifts = lazy(() => import("./pages/AdminGifts"));
const AdminUsers = lazy(() => import("./pages/AdminUsers"));
const NotFound = lazy(() => import("./pages/NotFound"));

export default function App() {
  return (
    <Suspense
      fallback={<p className="p-10 text-center text-sm text-[#6F6F6F]">Loading page...</p>}
    >
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/how-it-works" element={<HowItWorksPage />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/terms" element={<TermsAndConditions />} />
          <Route path="/preferences" element={<Preferences />} />
          <Route path="/recommendations" element={<Recommendations />} />
          <Route path="/explore" element={<ExploreGifts />} />
          <Route path="/gifts/:id" element={<GiftDetails />} />
          <Route path="/compare" element={<CompareGifts />} />

          <Route element={<GuestRoute />}>
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
          </Route>

          <Route element={<ProtectedRoute />}>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/collections" element={<Collections />} />
            <Route path="/recipients" element={<Recipients />} />

            <Route element={<RoleRoute roles={["admin"]} />}>
              <Route path="/admin/gifts" element={<AdminGifts />} />
              <Route path="/admin/users" element={<AdminUsers />} />
            </Route>
          </Route>

          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </Suspense>
  );
}
