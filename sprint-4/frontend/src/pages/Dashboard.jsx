import { Link } from "react-router-dom";
import Container from "../components/layout/Container";
import Card from "../components/ui/Card";
import Button from "../components/ui/Button";
import { useAuth } from "../hooks/useAuth";

export default function Dashboard() {
  const { user, logout } = useAuth();

  const createdDateTime = user?.created_at
    ? new Date(user.created_at).toLocaleString()
    : "N/A";

  return (
    <Container className="py-8 sm:py-12">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-brand-700">
            GiftGenie Dashboard
          </p>
          <h1 className="mt-1 text-2xl font-bold text-[#222222] sm:text-3xl">
            Welcome, {user.name}
          </h1>
          <p className="mt-1 text-sm text-[#6F6F6F]">
            Signed in as {user.email}
          </p>
        </div>
        <Button variant="outline" onClick={logout}>
          Log out
        </Button>
      </div>

      {/* User Account Details */}
      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        <Card>
          <p className="text-xs font-semibold uppercase tracking-wide text-[#6F6F6F]">
            User Name
          </p>
          <p className="mt-2 text-xl font-bold text-[#222222]">{user.name}</p>
        </Card>

        <Card>
          <p className="text-xs font-semibold uppercase tracking-wide text-[#6F6F6F]">
            Role
          </p>
          <p className="mt-2 inline-block rounded-full bg-brand-50 px-3 py-1 text-sm font-bold capitalize text-brand-700">
            {user.role}
          </p>
        </Card>

        <Card>
          <p className="text-xs font-semibold uppercase tracking-wide text-[#6F6F6F]">
            Account Created (Date &amp; Time)
          </p>
          <p className="mt-2 text-base font-semibold text-[#222222]">
            {createdDateTime}
          </p>
        </Card>
      </div>

      {/* Quick Role-Aware Actions */}
      <div className="mt-8 flex flex-wrap gap-3">
        <Button as={Link} to="/preferences">
          Find a Gift
        </Button>
        <Button as={Link} to="/explore" variant="outline">
          Explore Gifts
        </Button>
        <Button as={Link} to="/collections" variant="outline">
          My Collections
        </Button>
        {user.role === "admin" && (
          <Button as={Link} to="/admin/gifts" variant="outline">
            Admin CRUD Panel
          </Button>
        )}
      </div>
    </Container>
  );
}
