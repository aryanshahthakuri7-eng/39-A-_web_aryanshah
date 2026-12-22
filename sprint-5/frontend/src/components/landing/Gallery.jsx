import { Link } from "react-router-dom";
import Container from "../layout/Container";

const showcaseItems = [
  {
    src: "/gifts/novels.jpg",
    title: "Bestseller Novel Collection",
    category: "Books",
    price: "Rs. 1,500",
  },
  {
    src: "/gifts/speaker.jpg",
    title: "Portable Bluetooth Speaker",
    category: "Music",
    price: "Rs. 3,000",
  },
  {
    src: "/gifts/coffee.jpg",
    title: "Gourmet Coffee Sampler",
    category: "Food",
    price: "Rs. 2,200",
  },
  {
    src: "/gifts/fitband.jpg",
    title: "Fitness Tracker Band",
    category: "Fitness",
    price: "Rs. 3,500",
  },
  {
    src: "/gifts/sketchkit.jpg",
    title: "Professional Sketching Kit",
    category: "Art",
    price: "Rs. 1,800",
  },
  {
    src: "/gifts/perfume.jpg",
    title: "Luxury Perfume Gift Set",
    category: "Fashion",
    price: "Rs. 4,000",
  },
];

export default function Gallery() {
  return (
    <section id="gallery" className="scroll-mt-16 bg-white py-14 sm:py-20">
      <Container>
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-2xl font-bold text-[#222222] sm:text-3xl">
              Curated Gift Gallery
            </h2>
            <p className="mt-1 text-sm text-[#6F6F6F]">
              Popular gift picks across categories with transparent Nepalese
              pricing.
            </p>
          </div>
          <Link
            to="/explore"
            className="text-sm font-semibold text-brand-700 hover:underline"
          >
            View full catalog &rarr;
          </Link>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {showcaseItems.map((item) => (
            <Link
              key={item.src}
              to="/explore"
              className="group overflow-hidden rounded-2xl border border-[#E8E5E0] bg-[#FAF9F7] transition-colors hover:border-brand-500"
            >
              <img
                src={item.src}
                alt={item.title}
                width="600"
                height="400"
                loading="lazy"
                decoding="async"
                className="aspect-[3/2] w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
              />
              <div className="flex items-center justify-between bg-white px-4 py-3">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-brand-700">
                    {item.category}
                  </p>
                  <p className="text-sm font-bold text-[#222222]">
                    {item.title}
                  </p>
                </div>
                <span className="text-sm font-bold text-brand-700">
                  {item.price}
                </span>
              </div>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}
