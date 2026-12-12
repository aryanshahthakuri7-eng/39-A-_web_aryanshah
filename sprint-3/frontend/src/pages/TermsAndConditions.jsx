import { Link } from "react-router-dom";
import Container from "../components/layout/Container";
import Card from "../components/ui/Card";
import Button from "../components/ui/Button";

const sections = [
  {
    title: "1. Acceptance of Terms",
    body: "By registering or using GiftGenie, you agree to comply with these Terms and Conditions. If you do not agree, please do not create an account or use the platform.",
  },
  {
    title: "2. Platform Purpose (Non-Commercial)",
    body: "GiftGenie is a personalized gift recommendation and collection management platform. It is not an e-commerce store and does not process payments, orders, or deliveries.",
  },
  {
    title: "3. Accounts & Security",
    body: "You are responsible for keeping your login credentials private. Passwords are encrypted using bcrypt hashing, and active sessions are secured using httpOnly JWT cookies.",
  },
  {
    title: "4. Rule-Based Recommendations & Pricing",
    body: "Gift suggestions are calculated using a 4-point rule-based scoring engine (recipient, occasion, budget, and interest). Displayed prices in Nepalese Rupees (Rs.) are reference estimates only.",
  },
  {
    title: "5. User Collections & Acceptable Use",
    body: "Users may create, edit, and delete personal gift collections. You agree not to misuse the platform, bypass authentication middleware, or attempt unauthorized access to admin routes.",
  },
  {
    title: "6. Changes to Terms",
    body: "GiftGenie may update these terms as new features are added in future sprints. Continued use of the platform after updates indicates acceptance of the revised terms.",
  },
];

export default function TermsAndConditions() {
  return (
    <section className="py-12 sm:py-16">
      <Container className="max-w-3xl">
        <Card className="p-6 sm:p-10">
          <p className="text-sm font-semibold uppercase tracking-wide text-brand-700">
            Legal &amp; Platform Policy
          </p>
          <h1 className="mt-2 text-3xl font-bold text-[#222222] sm:text-4xl">
            Terms and Conditions
          </h1>
          <p className="mt-2 text-sm text-[#6F6F6F]">
            Effective Date: December 2026 &bull; GiftGenie Platform
          </p>

          <div className="mt-8 flex flex-col gap-6">
            {sections.map((section) => (
              <div
                key={section.title}
                className="border-b border-[#E8E5E0] pb-5 last:border-b-0 last:pb-0"
              >
                <h2 className="text-lg font-semibold text-[#222222]">
                  {section.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#6F6F6F]">
                  {section.body}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-col gap-3 border-t border-[#E8E5E0] pt-6 sm:flex-row">
            <Button as={Link} to="/register">
              Back to Register
            </Button>
            <Button as={Link} to="/" variant="outline">
              Go to Home
            </Button>
          </div>
        </Card>
      </Container>
    </section>
  );
}
