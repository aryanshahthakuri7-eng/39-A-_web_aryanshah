import { Link } from "react-router-dom";
import Container from "../components/layout/Container";
import Card from "../components/ui/Card";
import Button from "../components/ui/Button";
import { useAuth } from "../hooks/useAuth";

export default function Forbidden() {
  const { user } = useAuth();

  return (
    <Container className="py-16">
      <Card className="mx-auto max-w-lg text-center">
        <p className="text-5xl font-extrabold text-brand-600">403</p>
        <h1 className="mt-3 text-2xl font-bold text-[#222222]">
          Access Denied — Admin Only
        </h1>
        <p className="mt-2 text-sm text-[#6F6F6F]">
          {user ? (
            <>
              Signed in as <strong>{user.name}</strong> (role:{" "}
              <strong className="capitalize">{user.role}</strong>). Your account
              does not have permission to open this admin page.
            </>
          ) : (
            "Your account does not have permission to open this page."
          )}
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
