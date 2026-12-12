import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Container from "./Container";
import Button from "../ui/Button";
import { useAuth } from "../../hooks/useAuth";

const navLinks = [
  { label: "Features", to: "/#features", isHash: true },
  { label: "How it works", to: "/#how", isHash: true },
  { label: "Terms & Conditions", to: "/terms", isHash: false },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  function closeMenu() {
    setOpen(false);
  }

  async function handleLogout() {
    await logout();
    closeMenu();
    navigate("/");
  }

  return (
    <header className="sticky top-0 z-20 border-b border-[#E8E5E0] bg-white/95 backdrop-blur">
      <Container className="flex h-16 items-center justify-between">
        <Link
          to="/"
          className="flex items-center gap-2 text-xl font-bold text-brand-700"
        >
          <svg
            viewBox="0 0 24 24"
            width="24"
            height="24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            className="text-brand-600"
          >
            <path d="M20 12v10H4V12M2 7h20v5H2zM12 22V7M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7zM12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z" />
          </svg>
          <span>GiftGenie</span>
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
          {navLinks.map((link) =>
            link.isHash ? (
              <a
                key={link.to}
                href={link.to}
                className="text-sm font-medium text-slate-600 hover:text-brand-700"
              >
                {link.label}
              </a>
            ) : (
              <Link
                key={link.to}
                to={link.to}
                className="text-sm font-medium text-slate-600 hover:text-brand-700"
              >
                {link.label}
              </Link>
            ),
          )}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          {user ? (
            <>
              <span className="text-sm font-medium text-[#6F6F6F]">
                Hi, {user.name}
              </span>
              <Button as={Link} to="/dashboard" variant="ghost">
                Dashboard
              </Button>
              <Button variant="outline" onClick={handleLogout}>
                Log out
              </Button>
            </>
          ) : (
            <>
              <Button as={Link} to="/login" variant="ghost">
                Log in
              </Button>
              <Button as={Link} to="/register">
                Get started
              </Button>
            </>
          )}
        </div>

        <button
          type="button"
          className="min-h-11 rounded-lg px-4 font-semibold text-slate-700 hover:bg-slate-100 md:hidden"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
        >
          {open ? "Close" : "Menu"}
        </button>
      </Container>

      {open && (
        <div className="border-t border-[#E8E5E0] bg-white md:hidden">
          <Container className="flex flex-col gap-1 py-3">
            {navLinks.map((link) =>
              link.isHash ? (
                <a
                  key={link.to}
                  href={link.to}
                  onClick={closeMenu}
                  className="rounded-lg px-3 py-3 text-base text-slate-700 hover:bg-brand-50"
                >
                  {link.label}
                </a>
              ) : (
                <Link
                  key={link.to}
                  to={link.to}
                  onClick={closeMenu}
                  className="rounded-lg px-3 py-3 text-base text-slate-700 hover:bg-brand-50"
                >
                  {link.label}
                </Link>
              ),
            )}
            <div className="mt-2 flex flex-col gap-2">
              {user ? (
                <>
                  <p className="px-3 text-sm text-[#6F6F6F]">
                    Signed in as {user.name}
                  </p>
                  <Button
                    as={Link}
                    to="/dashboard"
                    variant="ghost"
                    onClick={closeMenu}
                  >
                    Dashboard
                  </Button>
                  <Button variant="outline" onClick={handleLogout}>
                    Log out
                  </Button>
                </>
              ) : (
                <>
                  <Button
                    as={Link}
                    to="/login"
                    variant="outline"
                    onClick={closeMenu}
                  >
                    Log in
                  </Button>
                  <Button as={Link} to="/register" onClick={closeMenu}>
                    Get started
                  </Button>
                </>
              )}
            </div>
          </Container>
        </div>
      )}
    </header>
  );
}
