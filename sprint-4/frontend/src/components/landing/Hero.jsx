import { Link } from "react-router-dom";
import Container from "../layout/Container";
import Button from "../ui/Button";

export default function Hero() {
  return (
    <section
      id="top"
      className="bg-linear-to-b from-brand-50 via-[#FAF9F7] to-white"
    >
      <Container className="py-16 text-center sm:py-24">
        <p className="inline-block rounded-full bg-brand-100 px-3.5 py-1 text-sm font-semibold text-brand-700">
          Personalized Gift Recommendation Platform
        </p>
        <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-[#222222] sm:text-5xl lg:text-6xl">
          Find a Gift They&apos;ll Love
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-[#6F6F6F]">
          Tell us who you&apos;re buying for, the occasion, your budget in Rs.,
          and their interests. GiftGenie uses a transparent 4-point rule-based
          scoring system to find suitable gift ideas.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <Button as={Link} to="/preferences" className="sm:min-w-44">
            Find a Gift
          </Button>
          <Button as={Link} to="/explore" variant="outline">
            Explore Gifts
          </Button>
        </div>
      </Container>
    </section>
  );
}
