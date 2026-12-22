import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Container from "../components/layout/Container";
import Card from "../components/ui/Card";
import Button from "../components/ui/Button";
import { fetchOccasions } from "../api/gifts";

const RECIPIENTS = ["Friend", "Partner", "Family", "Colleague"];
const BUDGETS = [
  "Under Rs. 1,000",
  "Rs. 1,000–3,000",
  "Rs. 3,000–5,000",
  "Rs. 5,000+",
];
const INTERESTS = [
  "Technology",
  "Fitness",
  "Gaming",
  "Books",
  "Fashion",
  "Travel",
  "Music",
  "Art",
  "Food",
];

export default function Preferences() {
  const navigate = useNavigate();
  const [occasions, setOccasions] = useState([
    "Birthday",
    "Anniversary",
    "Graduation",
    "Wedding",
    "Celebration",
    "Just Because",
  ]);
  const [prefs, setPrefs] = useState({
    recipient: "Partner",
    occasion: "Birthday",
    budget: "Rs. 3,000–5,000",
    interest: "Technology",
  });

  useEffect(() => {
    fetchOccasions()
      .then((data) => {
        if (data.occasions?.length) {
          setOccasions(data.occasions.map((o) => o.name));
        }
      })
      .catch(() => {});
  }, []);

  function handleSubmit(e) {
    e.preventDefault();
    const params = new URLSearchParams(prefs).toString();
    navigate(`/recommendations?${params}`);
  }

  function renderChips(field, options) {
    return (
      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
        {options.map((option) => {
          const active = prefs[field] === option;
          return (
            <button
              key={option}
              type="button"
              onClick={() => setPrefs({ ...prefs, [field]: option })}
              className={`rounded-xl border-2 px-3 py-2.5 text-sm font-medium transition-colors ${
                active
                  ? "border-brand-600 bg-brand-50 font-semibold text-brand-700"
                  : "border-[#E8E5E0] bg-white text-[#222222] hover:border-brand-500"
              }`}
            >
              {option}
            </button>
          );
        })}
      </div>
    );
  }

  return (
    <Container className="py-10 sm:py-14">
      <div className="mx-auto max-w-2xl">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-[#222222]">
            Tell Us What You&apos;re Looking For
          </h1>
          <p className="mt-2 text-sm text-[#6F6F6F]">
            Select recipient, occasion, budget, and interest for 4-point
            rule-based gift recommendations.
          </p>
        </div>

        <Card className="mt-8">
          <form onSubmit={handleSubmit} className="flex flex-col gap-6">
            <div>
              <p className="mb-2.5 text-sm font-semibold text-[#222222]">
                1. Recipient
              </p>
              {renderChips("recipient", RECIPIENTS)}
            </div>

            <div>
              <p className="mb-2.5 text-sm font-semibold text-[#222222]">
                2. Occasion
              </p>
              {renderChips("occasion", occasions)}
            </div>

            <div>
              <p className="mb-2.5 text-sm font-semibold text-[#222222]">
                3. Budget
              </p>
              {renderChips("budget", BUDGETS)}
            </div>

            <div>
              <p className="mb-2.5 text-sm font-semibold text-[#222222]">
                4. Interest
              </p>
              {renderChips("interest", INTERESTS)}
            </div>

            <Button type="submit" className="mt-2 w-full">
              Get Recommendations
            </Button>
          </form>
        </Card>
      </div>
    </Container>
  );
}
