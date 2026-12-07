import { Link } from "react-router-dom";
import Container from "./Container";

const year = new Date().getFullYear();

export default function Footer() {
  return (
    <footer id="contact" className="border-t border-slate-200 bg-slate-50 py-8">
      <Container
        className="flex flex-col items-center gap-4 text-center text-sm
text-slate-600 sm:flex-row sm:justify-between sm:text-left"
      >
        <p>CampusHub, a Campus Management System</p>
        <nav aria-label="Footer navigation" className="flex flex-wrap justify-center gap-5">
          <Link to="/" className="hover:text-brand-700">
            Home
          </Link>
          <Link to="/how-it-works" className="hover:text-brand-700">
            How it works
          </Link>
          <Link to="/contact" className="hover:text-brand-700">
            Contact
          </Link>
        </nav>
        <p>&copy; {year} All rights reserved</p>
      </Container>
    </footer>
  );
}
