import { Link } from "react-router-dom";
import Container from "../components/layout/Container";
import Card from "../components/ui/Card";
import Button from "../components/ui/Button";

const steps = [
  {
    step: "01",
    title: "Select Recipient & Occasion",
    description:
      "Tell GiftGenie who you are buying for (Friend, Partner, Family, or Colleague) and the occasion such as Birthday, Anniversary, or Graduation.",
  },
  {
    step: "02",
    title: "Score Gifts with 4 Rules",
    description:
      "Every gift is checked against Recipient, Occasion, Budget (in Rs.), and Interest for a transparent 0/4 to 4/4 match score—no black-box AI.",
  },
  {
    step: "03",
    title: "Compare & Save Collections",
    description:
      "Compare top recommendations side-by-side, save recipients you shop for often, and organize favorite gift ideas into personal collections.",
  },
];

export default function HowItWorksPage() {
  return (
    <section className="py-12 sm:py-16">
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-wide text-brand-700">
            Rule-Based Matching Engine
          </p>
          <h1 className="mt-2 text-3xl font-extrabold text-[#222222] sm:text-4xl">
            How GiftGenie Works
          </h1>
          <p className="mt-3 text-base text-[#6F6F6F]">
            Find meaningful gift ideas in three transparent steps.
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {steps.map((item) => (
            <Card key={item.step} className="flex flex-col">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-600 text-sm font-bold text-white">
                {item.step}
              </div>
              <h2 className="mt-5 text-xl font-semibold text-[#222222]">
                {item.title}
              </h2>
              <p className="mt-2 flex-1 text-sm text-[#6F6F6F]">
                {item.description}
              </p>
            </Card>
          ))}
        </div>

        <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
          <Button as={Link} to="/preferences">
            Try Gift Finder
          </Button>
          <Button as={Link} to="/contact" variant="outline">
            Contact Support
          </Button>
        </div>
      </Container>
    </section>
  );
}
