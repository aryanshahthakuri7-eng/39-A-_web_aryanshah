import { Link } from "react-router-dom";
import Container from "../components/layout/Container";
import Card from "../components/ui/Card";
import Button from "../components/ui/Button";
import Avatar from "../components/ui/Avatar";
import { useAuth } from "../hooks/useAuth";

export default function Dashboard() {
  const { user, logout } = useAuth();

  const createdDateTime = user?.created_at
    ? new Date(user.created_at).toLocaleString()
    : "N/A";

  return (
    <Container className="py-8 sm:py-12">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-4">
          <Avatar user={user} size="md" />
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-brand-700">
              GiftGenie Dashboard
            </p>
            <h1 className="mt-0.5 text-2xl font-bold text-[#222222] sm:text-3xl">
              Welcome, {user.name}
            </h1>
            <p className="text-sm text-[#6F6F6F]">Signed in as {user.email}</p>
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button as={Link} to="/profile" variant="outline">
            Edit Profile
          </Button>
          <Button variant="outline" onClick={logout}>
            Log out
          </Button>
        </div>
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

      {/* Quick Actions */}
      <div className="mt-8 flex flex-wrap gap-3">
        <Button as={Link} to="/preferences">
          Find a Gift
        </Button>
        <Button as={Link} to="/explore" variant="outline">
          Explore Gifts
        </Button>
        <Button as={Link} to="/recipients" variant="outline">
          Saved Recipients
        </Button>
        <Button as={Link} to="/collections" variant="outline">
          My Collections
        </Button>
        {user.role === "admin" && (
          <>
            <Button as={Link} to="/admin/gifts" variant="outline">
              Admin Gifts CRUD
            </Button>
            <Button as={Link} to="/admin/users" variant="outline">
              Admin Users CRUD
            </Button>
          </>
        )}
      </div>
    </Container>
  );
}
