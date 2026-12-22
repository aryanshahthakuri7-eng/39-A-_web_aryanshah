import { useState } from "react";
import { Link } from "react-router-dom";
import Container from "../components/layout/Container";
import Card from "../components/ui/Card";
import Button from "../components/ui/Button";
import Input from "../components/ui/Input";

const initialForm = { name: "", email: "", message: "" };

function validateForm(values) {
  const errors = {};
  if (!values.name.trim()) errors.name = "Name is required.";
  if (!values.email.trim()) {
    errors.email = "Email is required.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = "Please enter a valid email address.";
  }
  if (!values.message.trim()) errors.message = "Message is required.";
  return errors;
}

export default function Contact() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: "" }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    const nextErrors = validateForm(form);
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }
    setErrors({});
    setSubmitted(true);
  }

  return (
    <section className="py-12 sm:py-16">
      <Container className="max-w-2xl">
        <div className="text-center">
          <p className="text-sm font-semibold uppercase tracking-wide text-brand-700">
            Get in Touch
          </p>
          <h1 className="mt-2 text-3xl font-extrabold text-[#222222] sm:text-4xl">
            Contact GiftGenie
          </h1>
          <p className="mt-2 text-base text-[#6F6F6F]">
            Have a question or gift suggestion for our catalog? Send us a note.
          </p>
        </div>

        <Card className="mt-8">
          {submitted ? (
            <div className="py-4 text-center" role="status">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-brand-100 text-lg font-bold text-brand-700">
                ✓
              </div>
              <h2 className="mt-4 text-2xl font-bold text-[#222222]">
                Message received
              </h2>
              <p className="mt-2 text-sm text-[#6F6F6F]">
                Thank you, <strong>{form.name}</strong>. We received your
                message and will follow up at <strong>{form.email}</strong>.
              </p>
              <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
                <Button
                  type="button"
                  onClick={() => {
                    setForm(initialForm);
                    setSubmitted(false);
                  }}
                >
                  Send another message
                </Button>
                <Button as={Link} to="/" variant="outline">
                  Back to home
                </Button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <Input
                id="contact-name"
                name="name"
                label="Full Name"
                placeholder="Your name"
                value={form.name}
                onChange={handleChange}
                error={errors.name}
              />
              <Input
                id="contact-email"
                name="email"
                type="email"
                label="Email"
                placeholder="you@example.com"
                value={form.email}
                onChange={handleChange}
                error={errors.email}
              />
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="contact-message"
                  className="text-sm font-medium text-slate-700"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  placeholder="Write your message..."
                  value={form.message}
                  onChange={handleChange}
                  className={`w-full rounded-xl border bg-white p-3 text-sm outline-none focus:border-brand-600 ${
                    errors.message ? "border-red-500" : "border-[#E8E5E0]"
                  }`}
                />
                {errors.message && (
                  <p className="text-sm text-red-600">{errors.message}</p>
                )}
              </div>
              <Button type="submit" className="w-full">
                Send message
              </Button>
            </form>
          )}
        </Card>
      </Container>
    </section>
  );
}
