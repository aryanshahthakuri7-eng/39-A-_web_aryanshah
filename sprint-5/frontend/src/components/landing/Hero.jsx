import { Link } from "react-router-dom";
import Container from "../layout/Container";
import Button from "../ui/Button";
import heroGift from "../../assets/hero-gift.jpg";

export default function Hero() {
  return (
    <section
      id="top"
      className="border-b border-[#E8E5E0] bg-[#FAF9F7] py-12 sm:py-16 lg:py-20"
    >
      <Container>
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="text-xs font-bold uppercase tracking-widest text-brand-700">
              GiftGenie &bull; Nepal Gift Finder
            </p>
            <h1 className="mt-3 text-4xl font-extrabold tracking-tight text-[#222222] sm:text-5xl xl:text-6xl">
              Find a Gift They&apos;ll Love
            </h1>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-[#6F6F6F] sm:text-lg">
              Choose who you are shopping for, the occasion, your budget in Rs.,
              and their interests. GiftGenie scores our catalog on a simple
              4-point scale and helps you organize top picks into collections.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button as={Link} to="/preferences" className="sm:min-w-44">
                Find a Gift
              </Button>
              <Button as={Link} to="/explore" variant="outline">
                Explore Gifts
              </Button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="grid grid-cols-2 gap-4">
              <div className="col-span-2 overflow-hidden rounded-2xl border border-[#E8E5E0] bg-white p-3 shadow-sm sm:col-span-1">
                <img
                  src={heroGift}
                  alt="Wireless Noise-Canceling Headphones"
                  width="600"
                  height="450"
                  fetchPriority="high"
                  className="aspect-[4/3] w-full rounded-xl object-cover"
                />
                <div className="mt-3 flex items-center justify-between px-1 text-sm">
                  <span className="font-semibold text-[#222222]">
                    Wireless Headphones
                  </span>
                  <span className="font-bold text-brand-700">Rs. 4,500</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 sm:col-span-1 sm:grid-cols-1">
                <div className="overflow-hidden rounded-2xl border border-[#E8E5E0] bg-white p-2.5 shadow-sm">
                  <img
                    src="/gifts/smartwatch.jpg"
                    alt="Smart Fitness Watch"
                    width="400"
                    height="300"
                    className="aspect-[16/10] w-full rounded-xl object-cover"
                  />
                  <div className="mt-2 flex items-center justify-between px-1 text-xs">
                    <span className="font-semibold text-[#222222]">
                      Smart Watch
                    </span>
                    <span className="font-bold text-brand-700">Rs. 6,000</span>
                  </div>
                </div>

                <div className="overflow-hidden rounded-2xl border border-[#E8E5E0] bg-white p-2.5 shadow-sm">
                  <img
                    src="/gifts/backpack.jpg"
                    alt="Waterproof Travel Backpack"
                    width="400"
                    height="300"
                    className="aspect-[16/10] w-full rounded-xl object-cover"
                  />
                  <div className="mt-2 flex items-center justify-between px-1 text-xs">
                    <span className="font-semibold text-[#222222]">
                      Travel Backpack
                    </span>
                    <span className="font-bold text-brand-700">Rs. 2,800</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
