import { Link, Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import Container from "../components/layout/Container";
import Card from "../components/ui/Card";
import Button from "../components/ui/Button";

export default function AdminRoute() {
  const { user, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return <p className="p-10 text-center text-[#6F6F6F]">Loading...</p>;
  }

  if (!user) {
    return <Navigate to="/login" replace state={{ from: location }} />;
  }

  if (user.role !== "admin") {
    return (
      <Container className="py-16">
        <Card className="mx-auto max-w-lg text-center">
          <p className="text-sm font-semibold uppercase tracking-wide text-red-600">
            403 Forbidden — RBAC Access Denied
          </p>
          <h1 className="mt-2 text-2xl font-bold text-[#222222]">
            Administrator Access Required
          </h1>
          <p className="mt-2 text-sm text-[#6F6F6F]">
            You are signed in as <strong>{user.name}</strong> (role:{" "}
            <strong className="capitalize">{user.role}</strong>). Only users with
            the <strong>admin</strong> role can manage gifts, categories, and
            occasions.
          </p>
          <div className="mt-6 flex justify-center gap-3">
            <Button as={Link} to="/dashboard">
              Back to Dashboard
            </Button>
            <Button as={Link} to="/explore" variant="outline">
              Explore Gifts
            </Button>
          </div>
        </Card>
      </Container>
    );
  }

  return <Outlet />;
}
