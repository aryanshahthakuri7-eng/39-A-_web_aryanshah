import Hero from "../components/landing/Hero";
import Features from "../components/landing/Features";
import HowItWorks from "../components/landing/HowItWorks";
import CallToAction from "../components/landing/CallToAction";

//Modify it as such that it now only contains what truly the Home needs (Hero, Features, HowItWorks, CallToAction) wrapped by <></> as parent wrapper
//Rest will be handled by a new file [src/components/layout/Layout.jsx]

export default function Home() {
  return (
    <>
        <Hero />
        <Features />
        <HowItWorks/>
        <CallToAction/>
    </>
  );
}
