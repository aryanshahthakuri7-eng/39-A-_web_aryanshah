import { Outlet } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import Forbidden from "../pages/Forbidden";

export default function RoleRoute({ roles }) {
  const { user, loading } = useAuth();

  if (loading) {
    return <p className="p-10 text-center text-[#6F6F6F]">Loading...</p>;
  }

  if (!user || !roles.includes(user.role)) {
    return <Forbidden />;
  }

  return <Outlet />;
}
