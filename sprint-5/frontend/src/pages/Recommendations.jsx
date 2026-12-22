import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import Container from "../components/layout/Container";
import Card from "../components/ui/Card";
import Button from "../components/ui/Button";
import Alert from "../components/ui/Alert";
import { recommendGifts } from "../api/gifts";
import { giftImageUrl } from "../utils/urls";

const LEVEL_STYLES = {
  "Highly Recommended": "bg-emerald-50 text-emerald-700",
  Recommended: "bg-brand-50 text-brand-700",
  Alternative: "bg-amber-50 text-amber-700",
  "Low Match": "bg-slate-100 text-slate-600",
};

export default function Recommendations() {
  const [searchParams] = useSearchParams();
  const [results, setResults] = useState([]);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [compareIds, setCompareIds] = useState([]);

  const prefs = {
    recipient: searchParams.get("recipient") || "Partner",
    occasion: searchParams.get("occasion") || "Birthday",
    budget: searchParams.get("budget") || "Rs. 3,000–5,000",
    interest: searchParams.get("interest") || "Technology",
  };

  useEffect(() => {
    recommendGifts(prefs)
      .then((data) => {
        setResults(data.recommendations || []);
        setMessage(data.message || "");
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [searchParams]); // eslint-disable-line react-hooks/exhaustive-deps

  function toggleCompare(id) {
    setCompareIds((prev) => {
      if (prev.includes(id)) return prev.filter((item) => item !== id);
      if (prev.length >= 3) return prev;
      return [...prev, id];
    });
  }

  return (
    <Container className="py-10">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-[#222222] sm:text-3xl">
            Personalized Gift Recommendations
          </h1>
          <p className="mt-1 text-sm text-[#6F6F6F]">
            {prefs.recipient} &bull; {prefs.occasion} &bull; {prefs.budget}{" "}
            &bull; {prefs.interest}
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          {compareIds.length >= 2 && (
            <Button as={Link} to={`/compare?ids=${compareIds.join(",")}`}>
              Compare ({compareIds.length})
            </Button>
          )}
          <Button as={Link} to="/preferences" variant="outline">
            Change Preferences
          </Button>
        </div>
      </div>

      {message && (
        <div className="mt-4 rounded-xl border border-brand-100 bg-brand-50 px-4 py-3 text-sm font-medium text-brand-700">
          {message}
        </div>
      )}

      <div className="mt-4">
        <Alert type="error">{error}</Alert>
      </div>

      {loading ? (
        <p className="mt-8 text-sm text-[#6F6F6F]">Scoring gifts...</p>
      ) : (
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {results.map((gift) => {
            const isSelected = compareIds.includes(gift.id);
            const detailQuery = new URLSearchParams(prefs).toString();
            return (
              <Card key={gift.id} className="flex flex-col justify-between p-4">
                <div>
                  <img
                    src={giftImageUrl(gift.image)}
                    alt={gift.name}
                    loading="lazy"
                    decoding="async"
                    className="aspect-[4/3] w-full rounded-xl bg-brand-50 object-cover"
                  />

                  <div className="mt-3 flex items-center justify-between gap-2">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-bold ${
                        LEVEL_STYLES[gift.match.level] || LEVEL_STYLES["Low Match"]
                      }`}
                    >
                      {gift.match.score}/4 &bull; {gift.match.level}
                    </span>
                    <span className="text-xs font-semibold uppercase text-brand-700">
                      {gift.category_name}
                    </span>
                  </div>

                  <div className="mt-3 rounded-lg bg-brand-50 px-3 py-2 text-xs font-medium text-brand-700">
                    {gift.match.reason}
                  </div>

                  <h2 className="mt-3 text-lg font-bold text-[#222222]">
                    {gift.name}
                  </h2>
                  <p className="mt-1 line-clamp-2 text-sm text-[#6F6F6F]">
                    {gift.description}
                  </p>
                </div>

                <div className="mt-4">
                  <p className="text-lg font-bold text-brand-700">
                    {gift.formatted_price}
                  </p>
                  <div className="mt-3 flex gap-2">
                    <Button
                      as={Link}
                      to={`/gifts/${gift.id}?${detailQuery}`}
                      className="flex-1 text-sm"
                    >
                      View Details
                    </Button>
                    <Button
                      type="button"
                      variant={isSelected ? "primary" : "outline"}
                      onClick={() => toggleCompare(gift.id)}
                      className="text-sm"
                    >
                      {isSelected ? "Selected" : "Compare"}
                    </Button>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      )}
    </Container>
  );
}
