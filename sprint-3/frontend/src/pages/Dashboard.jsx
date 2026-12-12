import { useEffect, useState } from "react";
import Container from "../components/layout/Container";
import Card from "../components/ui/Card";
import Alert from "../components/ui/Alert";
import Button from "../components/ui/Button";
import { useAuth } from "../hooks/useAuth";
import { api } from "../api/client";

export default function Dashboard() {
  const { user, logout } = useAuth();
  const [sampleGifts, setSampleGifts] = useState([]);
  const [statusMsg, setStatusMsg] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    api("/protected")
      .then((data) => {
        setStatusMsg(data.message || "Protected session verified");
        setSampleGifts(data.sampleGifts || []);
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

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

      {/* Required User Account Summary Cards */}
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

      {/* Protected Backend Data Section */}
      <div className="mt-10">
        <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
          <h2 className="text-xl font-semibold text-[#222222]">
            Featured GiftGenie Picks
          </h2>
          {statusMsg && (
            <span className="text-xs font-semibold text-emerald-700">
              {statusMsg}
            </span>
          )}
        </div>
        <p className="mt-1 text-sm text-[#6F6F6F]">
          Loaded from the protected <code>/api/protected</code> endpoint using
          your httpOnly JWT cookie.
        </p>

        <div className="mt-4">
          {loading && (
            <p className="text-sm text-[#6F6F6F]">Loading protected data...</p>
          )}
          <Alert type="error">{error}</Alert>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {sampleGifts.map((gift) => (
              <Card key={gift.id}>
                <p className="text-xs font-semibold uppercase tracking-wide text-brand-700">
                  {gift.category}
                </p>
                <p className="mt-1 text-lg font-semibold text-[#222222]">
                  {gift.name}
                </p>
                <p className="mt-2 text-base font-bold text-brand-700">
                  {gift.price}
                </p>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </Container>
  );
}
