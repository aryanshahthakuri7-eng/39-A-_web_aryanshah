import Container from "../layout/Container";

const steps = [
  {
    title: "Tell Us Your Preferences",
    text: "Pick the recipient, occasion, budget in Rs., and their personal interests.",
  },
  {
    title: "Get Matched Gifts",
    text: "GiftGenie calculates a 4/4 match score and explains why each gift fits.",
  },
  {
    title: "Choose and Organize",
    text: "Compare top picks side-by-side and save them into your collections.",
  },
];

export default function HowItWorks() {
  return (
    <section id="how" className="scroll-mt-16 bg-[#FAF9F7] py-16 sm:py-20">
      <Container>
        <h2 className="text-center text-3xl font-bold text-[#222222] sm:text-4xl">
          How it works
        </h2>
        <div className="mt-10 grid gap-8 md:grid-cols-3">
          {steps.map((step, index) => (
            <div key={step.title} className="text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-brand-600 text-lg font-bold text-white">
                {index + 1}
              </div>
              <h3 className="mt-4 text-lg font-semibold text-[#222222]">
                {step.title}
              </h3>
              <p className="mt-2 text-[#6F6F6F]">{step.text}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
