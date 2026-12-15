import { Routes, Route } from "react-router-dom";
import Layout from "./components/layout/Layout";
import GuestRoute from "./Routes/GuestRoute";
import ProtectedRoute from "./Routes/ProtectedRoute";
import AdminRoute from "./Routes/AdminRoute";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Preferences from "./pages/Preferences";
import Recommendations from "./pages/Recommendations";
import ExploreGifts from "./pages/ExploreGifts";
import GiftDetails from "./pages/GiftDetails";
import CompareGifts from "./pages/CompareGifts";
import Collections from "./pages/Collections";
import AdminGifts from "./pages/AdminGifts";
import TermsAndConditions from "./pages/TermsAndConditions";
import NotFound from "./pages/NotFound";

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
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
          <Route path="/collections" element={<Collections />} />
        </Route>

        <Route element={<AdminRoute />}>
          <Route path="/admin/gifts" element={<AdminGifts />} />
        </Route>

        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
