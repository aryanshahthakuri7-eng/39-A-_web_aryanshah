import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import Container from "../components/layout/Container";
import Card from "../components/ui/Card";
import Button from "../components/ui/Button";
import Alert from "../components/ui/Alert";
import { compareGifts } from "../api/gifts";
import { giftImageUrl } from "../utils/urls";

export default function CompareGifts() {
  const [searchParams] = useSearchParams();
  const rawIds = searchParams.get("ids") || "";
  const ids = rawIds
    .split(",")
    .map((n) => Number(n.trim()))
    .filter((n) => n > 0);
  const idsKey = ids.join(",");

  const [gifts, setGifts] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(ids.length >= 2);

  useEffect(() => {
    if (ids.length < 2) return;
    let active = true;
    compareGifts(ids)
      .then((data) => {
        if (active) setGifts(data.gifts || []);
      })
      .catch((err) => {
        if (active) setError(err.message);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [idsKey]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <Container className="py-10">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-[#222222] sm:text-3xl">
            Compare Gifts
          </h1>
          <p className="mt-1 text-sm text-[#6F6F6F]">
            Side-by-side comparison of selected gift options.
          </p>
        </div>
        <Button as={Link} to="/explore" variant="outline">
          Explore More
        </Button>
      </div>

      <div className="mt-4">
        <Alert type="error">{error}</Alert>
      </div>

      {loading ? (
        <p className="mt-8 text-sm text-[#6F6F6F]">Loading comparison...</p>
      ) : gifts.length < 2 ? (
        <Card className="mt-6 text-center">
          <p className="font-semibold text-[#222222]">
            Select 2 or 3 gifts to compare
          </p>
          <p className="mt-1 text-sm text-[#6F6F6F]">
            Go to Explore Gifts or Recommendations and select 2–3 gifts.
          </p>
          <Button as={Link} to="/explore" className="mt-4">
            Explore Gifts
          </Button>
        </Card>
      ) : (
        <div className="mt-6 overflow-x-auto rounded-2xl border border-[#E8E5E0] bg-white">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-[#E8E5E0] bg-brand-50">
                <th className="p-4 font-bold text-brand-700">Attribute</th>
                {gifts.map((g) => (
                  <th key={g.id} className="p-4 font-bold text-[#222222]">
                    {g.name}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-[#E8E5E0]">
                <th className="p-4 font-semibold text-[#6F6F6F]">Image</th>
                {gifts.map((g) => (
                  <td key={g.id} className="p-4">
                    <img
                      src={giftImageUrl(g.image)}
                      alt={g.name}
                      className="h-24 w-32 rounded-xl object-cover"
                    />
                  </td>
                ))}
              </tr>
              <tr className="border-b border-[#E8E5E0]">
                <th className="p-4 font-semibold text-[#6F6F6F]">Price</th>
                {gifts.map((g) => (
                  <td key={g.id} className="p-4 font-bold text-brand-700">
                    {g.formatted_price}
                  </td>
                ))}
              </tr>
              <tr className="border-b border-[#E8E5E0]">
                <th className="p-4 font-semibold text-[#6F6F6F]">Category</th>
                {gifts.map((g) => (
                  <td key={g.id} className="p-4">
                    {g.category_name}
                  </td>
                ))}
              </tr>
              <tr className="border-b border-[#E8E5E0]">
                <th className="p-4 font-semibold text-[#6F6F6F]">Occasion</th>
                {gifts.map((g) => (
                  <td key={g.id} className="p-4">
                    {g.occasion_name}
                  </td>
                ))}
              </tr>
              <tr className="border-b border-[#E8E5E0]">
                <th className="p-4 font-semibold text-[#6F6F6F]">Recipient</th>
                {gifts.map((g) => (
                  <td key={g.id} className="p-4">
                    {g.recipient}
                  </td>
                ))}
              </tr>
              <tr>
                <th className="p-4 font-semibold text-[#6F6F6F]">Interest</th>
                {gifts.map((g) => (
                  <td key={g.id} className="p-4">
                    {g.interest}
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      )}
    </Container>
  );
}
