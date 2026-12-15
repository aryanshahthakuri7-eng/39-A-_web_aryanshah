import { useEffect, useState } from "react";
import { Link, useParams, useSearchParams } from "react-router-dom";
import Container from "../components/layout/Container";
import Card from "../components/ui/Card";
import Button from "../components/ui/Button";
import Alert from "../components/ui/Alert";
import { fetchGiftById } from "../api/gifts";
import { addGiftToCollection, fetchCollections } from "../api/collections";
import { useAuth } from "../hooks/useAuth";

export default function GiftDetails() {
  const { id } = useParams();
  const [searchParams] = useSearchParams();
  const { user } = useAuth();

  const [gift, setGift] = useState(null);
  const [match, setMatch] = useState(null);
  const [collections, setCollections] = useState([]);
  const [selectedColId, setSelectedColId] = useState("");
  const [status, setStatus] = useState({ type: "", message: "" });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const prefs = {
      recipient: searchParams.get("recipient") || "",
      occasion: searchParams.get("occasion") || "",
      budget: searchParams.get("budget") || "",
      interest: searchParams.get("interest") || "",
    };

    fetchGiftById(id, prefs)
      .then((data) => {
        setGift(data.gift);
        setMatch(data.match || null);
      })
      .catch((err) => setStatus({ type: "error", message: err.message }))
      .finally(() => setLoading(false));
  }, [id, searchParams]);

  useEffect(() => {
    if (!user) return;
    fetchCollections()
      .then((data) => {
        const list = data.collections || [];
        setCollections(list);
        if (list.length > 0) setSelectedColId(String(list[0].id));
      })
      .catch(() => {});
  }, [user]);

  async function handleAddToCollection(e) {
    e.preventDefault();
    if (!selectedColId) return;
    try {
      const res = await addGiftToCollection(Number(selectedColId), gift.id);
      setStatus({ type: "success", message: res.message });
    } catch (err) {
      setStatus({ type: "error", message: err.message });
    }
  }

  if (loading) {
    return (
      <Container className="py-12">
        <p className="text-sm text-[#6F6F6F]">Loading gift details...</p>
      </Container>
    );
  }

  if (!gift) {
    return (
      <Container className="py-12">
        <Alert type="error">{status.message || "Gift not found"}</Alert>
        <Button as={Link} to="/explore" className="mt-4">
          Back to Explore
        </Button>
      </Container>
    );
  }

  return (
    <Container className="py-10">
      <Button as={Link} to="/explore" variant="ghost" className="mb-4 px-0">
        &larr; Back to Explore Gifts
      </Button>

      <Card className="p-6 sm:p-8">
        <div className="grid gap-8 md:grid-cols-2">
          <div className="flex min-h-64 flex-col items-center justify-center rounded-2xl border border-[#E8E5E0] bg-brand-50 p-6 text-center">
            <span className="rounded-full bg-white px-3 py-1 text-xs font-bold uppercase text-brand-700">
              {gift.category_name}
            </span>
            <p className="mt-4 text-xl font-bold text-brand-700">{gift.name}</p>
            <p className="mt-1 text-xs text-[#6F6F6F]">
              Ideal for {gift.recipient} &bull; {gift.occasion_name}
            </p>
          </div>

          <div>
            <h1 className="text-2xl font-bold text-[#222222] sm:text-3xl">
              {gift.name}
            </h1>
            <p className="mt-2 text-2xl font-bold text-brand-700">
              {gift.formatted_price}
            </p>
            <p className="mt-4 text-sm leading-relaxed text-[#6F6F6F]">
              {gift.description}
            </p>

            <div className="mt-5 grid grid-cols-2 gap-3 rounded-xl bg-[#FAF9F7] p-4 text-sm">
              <div>
                <span className="font-semibold">Category:</span>{" "}
                {gift.category_name}
              </div>
              <div>
                <span className="font-semibold">Occasion:</span>{" "}
                {gift.occasion_name}
              </div>
              <div>
                <span className="font-semibold">Recipient:</span>{" "}
                {gift.recipient}
              </div>
              <div>
                <span className="font-semibold">Interest:</span>{" "}
                {gift.interest}
              </div>
            </div>

            {match && (
              <div className="mt-5 rounded-xl border border-brand-100 bg-brand-50 p-4 text-sm">
                <p className="font-bold text-brand-700">
                  Match Score: {match.score}/4 ({match.level})
                </p>
                <p className="mt-1 text-brand-700">{match.reason}</p>
              </div>
            )}

            <div className="mt-5">
              <Alert type={status.type}>{status.message}</Alert>
            </div>

            {user ? (
              <form
                onSubmit={handleAddToCollection}
                className="mt-5 flex flex-col gap-3 sm:flex-row"
              >
                {collections.length > 0 ? (
                  <>
                    <select
                      value={selectedColId}
                      onChange={(e) => setSelectedColId(e.target.value)}
                      className="min-h-11 flex-1 rounded-xl border border-[#E8E5E0] bg-white px-3 text-sm"
                    >
                      {collections.map((c) => (
                        <option key={c.id} value={c.id}>
                          {c.name}
                        </option>
                      ))}
                    </select>
                    <Button type="submit">Add to Collection</Button>
                  </>
                ) : (
                  <Button as={Link} to="/collections">
                    Create a Collection First
                  </Button>
                )}
              </form>
            ) : (
              <div className="mt-5">
                <Button as={Link} to="/login">
                  Log in to Save to Collection
                </Button>
              </div>
            )}
          </div>
        </div>
      </Card>
    </Container>
  );
}
