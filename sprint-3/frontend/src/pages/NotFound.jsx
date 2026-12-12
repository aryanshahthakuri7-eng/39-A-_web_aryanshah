import { Link } from "react-router-dom";
import Container from "../components/layout/Container";
import Button from "../components/ui/Button";

export default function NotFound() {
  return (
    <Container className="py-20 text-center">
      <p className="text-sm font-semibold text-brand-700">404</p>
      <h1 className="mt-2 text-3xl font-bold text-[#222222] sm:text-4xl">
        Page not found
      </h1>
      <p className="mt-3 text-[#6F6F6F]">
        Sorry, the GiftGenie page you are looking for does not exist.
      </p>
      <div className="mt-8 flex justify-center">
        <Button as={Link} to="/">
          Back to home
        </Button>
      </div>
    </Container>
  );
}
