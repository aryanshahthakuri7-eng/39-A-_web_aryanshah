import { Link } from "react-router-dom";
import Container from "./Container";

const year = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="border-t border-[#E8E5E0] bg-white py-8">
      <Container className="flex flex-col items-center gap-3 text-center text-sm text-[#6F6F6F] sm:flex-row sm:justify-between sm:text-left">
        <p>GiftGenie — Personalized Gift Recommendation &amp; Management Platform</p>
        <div className="flex flex-wrap items-center justify-center gap-5">
          <Link to="/how-it-works" className="hover:text-brand-700">
            How It Works
          </Link>
          <Link to="/contact" className="hover:text-brand-700">
            Contact
          </Link>
          <Link to="/terms" className="font-medium text-brand-700 hover:underline">
            Terms &amp; Conditions
          </Link>
          <span>&copy; {year} GiftGenie</span>
        </div>
      </Container>
    </footer>
  );
}
