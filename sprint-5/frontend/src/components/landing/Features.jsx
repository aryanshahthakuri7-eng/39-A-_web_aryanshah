import Container from "../layout/Container";
import FeatureCard from "./FeatureCard";

const features = [
  {
    title: "4-Point Matching",
    description:
      "Scores every gift across recipient, occasion, budget, and interest out of 4.",
  },
  {
    title: "Explore & Filter",
    description:
      "Search gifts quickly by category, occasion, recipient, and Nepalese price range.",
  },
  {
    title: "Side-by-Side Compare",
    description:
      "Compare 2 to 3 gift options together before choosing the best fit.",
  },
  {
    title: "Gift Collections",
    description:
      "Organize favorite gift ideas into personal collections for upcoming events.",
  },
];

export default function Features() {
  return (
    <section id="features" className="scroll-mt-16 bg-white py-16 sm:py-20">
      <Container>
        <h2 className="text-center text-3xl font-bold text-[#222222] sm:text-4xl">
          Smart gifting without guesswork
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-center text-[#6F6F6F]">
          Simple rule-based recommendations and curated gift lists designed for
          every screen.
        </p>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, index) => (
            <FeatureCard
              key={feature.title}
              number={index + 1}
              title={feature.title}
              description={feature.description}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}
