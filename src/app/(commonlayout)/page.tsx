"use client";
import { useState, useEffect } from "react";
import { AnimatePresence } from "framer-motion";
import Hero from "@/src/components/hero-section";
import AboutUs from "@/src/components/mvpblocks/about-us";
import ContactUs from "@/src/components/mvpblocks/contact-us";
import FeatureSteps from "@/src/components/mvpblocks/feature";
import SimplePricing from "@/src/components/mvpblocks/simple-pricing";
import Team from "@/src/components/mvpblocks/team-1";
import TestimonialsCarousel from "@/src/components/mvpblocks/testimonials-carousel";
import LoadingPage from "@/src/components/shared/LoadingPage";

const Home = () => {
  const [isLoading, setIsLoading] = useState(true);
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 3000);

    return () => clearTimeout(timer);
  }, []);
  return (
    <main>
      <AnimatePresence mode="wait">
        {isLoading ? (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-white">
            <LoadingPage />
          </div>
        ) : (
          <>
            <Hero />
            <FeatureSteps />
            <AboutUs />
            <ContactUs />
            <SimplePricing />
            <Team />
            <TestimonialsCarousel />
          </>
        )}
      </AnimatePresence>
    </main>
  );
};

export default Home;
