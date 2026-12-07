import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import Container from "../components/layout/Container";
import Card from "../components/ui/Card";
import Button from "../components/ui/button";
import { Link } from "react-router-dom";

const steps = [
  {
    step: "01",
    title: "Create your campus account",
    description:
      "Sign up with your student email to unlock your personalized CampusHub dashboard and course tools.",
  },
  {
    step: "02",
    title: "Organize courses & schedules",
    description:
      "Add your classes, track upcoming assignments, and keep all your semester deadlines in one place.",
  },
  {
    step: "03",
    title: "Collaborate & stay on track",
    description:
      "Connect with classmates, share study resources, and get timely reminders before every deadline.",
  },
];

export default function HowItWorks() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-slate-900">
      <Navbar />
      <main className="flex-1 py-16">
        <Container>
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold uppercase tracking-wider text-brand-700">
              How It Works
            </p>
            <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Get started with CampusHub in three simple steps
            </h1>
            <p className="mt-4 text-lg text-slate-600">
              Designed for students to manage classes, deadlines, and campus life
              without the clutter.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {steps.map((item) => (
              <Card key={item.step} className="flex flex-col gap-3 p-6">
                <span className="text-sm font-bold text-brand-700">
                  STEP {item.step}
                </span>
                <h2 className="text-xl font-semibold text-slate-900">
                  {item.title}
                </h2>
                <p className="text-slate-600">{item.description}</p>
              </Card>
            ))}
          </div>

          <div className="mt-12 flex flex-col justify-center gap-3 sm:flex-row sm:gap-4">
            <Button as={Link} to="/contact">
              Have questions? Contact us
            </Button>
            <Button as={Link} to="/" variant="outline">
              Back to Home
            </Button>
          </div>
        </Container>
      </main>
      <Footer />
    </div>
  );
}
