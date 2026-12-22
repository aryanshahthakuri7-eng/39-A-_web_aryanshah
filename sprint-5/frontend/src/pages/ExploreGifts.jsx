import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Container from "../components/layout/Container";
import Card from "../components/ui/Card";
import Button from "../components/ui/Button";
import Alert from "../components/ui/Alert";
import { fetchCategories, fetchGifts, fetchOccasions } from "../api/gifts";
import { useDebounce } from "../hooks/useDebounce";
import { giftImageUrl } from "../utils/urls";

export default function ExploreGifts() {
  const [gifts, setGifts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [occasions, setOccasions] = useState([]);
  const [search, setSearch] = useState("");
  const debouncedSearch = useDebounce(search, 250);
  const [filters, setFilters] = useState({
    category: "",
    occasion: "",
    recipient: "",
    budget: "",
  });
  const [compareIds, setCompareIds] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    Promise.all([fetchCategories(), fetchOccasions()])
      .then(([catData, occData]) => {
        setCategories(catData.categories || []);
        setOccasions(occData.occasions || []);
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    let active = true;
    fetchGifts({ ...filters, search: debouncedSearch.trim() })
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
  }, [filters, debouncedSearch]);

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
            Explore Gifts
          </h1>
          <p className="mt-1 text-sm text-[#6F6F6F]">
            Search and filter our gift catalog with Nepalese pricing.
          </p>
        </div>
        {compareIds.length >= 2 && (
          <Button as={Link} to={`/compare?ids=${compareIds.join(",")}`}>
            Compare Selected ({compareIds.length})
          </Button>
        )}
      </div>

      {/* Search & Filters */}
      <Card className="mt-6">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          <input
            type="text"
            placeholder="Search gifts..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="min-h-11 rounded-xl border border-[#E8E5E0] px-3 text-sm outline-none focus:border-brand-600"
          />

          <select
            value={filters.category}
            onChange={(e) =>
              setFilters({ ...filters, category: e.target.value })
            }
            className="min-h-11 rounded-xl border border-[#E8E5E0] bg-white px-3 text-sm"
          >
            <option value="">All Categories</option>
            {categories.map((c) => (
              <option key={c.id} value={c.name}>
                {c.name}
              </option>
            ))}
          </select>

          <select
            value={filters.occasion}
            onChange={(e) =>
              setFilters({ ...filters, occasion: e.target.value })
            }
            className="min-h-11 rounded-xl border border-[#E8E5E0] bg-white px-3 text-sm"
          >
            <option value="">All Occasions</option>
            {occasions.map((o) => (
              <option key={o.id} value={o.name}>
                {o.name}
              </option>
            ))}
          </select>

          <select
            value={filters.recipient}
            onChange={(e) =>
              setFilters({ ...filters, recipient: e.target.value })
            }
            className="min-h-11 rounded-xl border border-[#E8E5E0] bg-white px-3 text-sm"
          >
            <option value="">All Recipients</option>
            <option value="Friend">Friend</option>
            <option value="Partner">Partner</option>
            <option value="Family">Family</option>
            <option value="Colleague">Colleague</option>
          </select>

          <select
            value={filters.budget}
            onChange={(e) => setFilters({ ...filters, budget: e.target.value })}
            className="min-h-11 rounded-xl border border-[#E8E5E0] bg-white px-3 text-sm"
          >
            <option value="">All Budgets</option>
            <option value="under_1000">Under Rs. 1,000</option>
            <option value="1000_3000">Rs. 1,000–3,000</option>
            <option value="3000_5000">Rs. 3,000–5,000</option>
            <option value="above_5000">Rs. 5,000+</option>
          </select>
        </div>
      </Card>

      <div className="mt-4">
        <Alert type="error">{error}</Alert>
      </div>

      {loading ? (
        <p className="mt-8 text-sm text-[#6F6F6F]">Loading gifts...</p>
      ) : gifts.length === 0 ? (
        <Card className="mt-6 text-center">
          <p className="font-semibold text-[#222222]">No matching gifts found</p>
          <p className="mt-1 text-sm text-[#6F6F6F]">
            Try clearing your search or selecting different filters.
          </p>
        </Card>
      ) : (
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {gifts.map((gift) => {
            const selected = compareIds.includes(gift.id);
            return (
              <Card
                key={gift.id}
                className="flex flex-col justify-between overflow-hidden p-4"
              >
                <div>
                  <img
                    src={giftImageUrl(gift.image)}
                    alt={gift.name}
                    loading="lazy"
                    decoding="async"
                    className="aspect-[4/3] w-full rounded-xl bg-brand-50 object-cover"
                  />
                  <span className="mt-3 block text-xs font-bold uppercase tracking-wide text-brand-700">
                    {gift.category_name} &bull; {gift.occasion_name}
                  </span>
                  <h2 className="mt-1 text-lg font-bold text-[#222222]">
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
                      to={`/gifts/${gift.id}`}
                      className="flex-1 text-sm"
                    >
                      View Details
                    </Button>
                    <Button
                      type="button"
                      variant={selected ? "primary" : "outline"}
                      onClick={() => toggleCompare(gift.id)}
                      className="text-sm"
                    >
                      {selected ? "Selected" : "Compare"}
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
