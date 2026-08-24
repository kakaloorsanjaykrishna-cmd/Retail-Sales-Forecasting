"use client";

import LandingNavbar from "../components/LandingNavbar";
import Hero from "../components/Hero";
import Features from "../components/Features";
import Statistics from "../components/Statistics";
import ForecastPreview from "../components/ForecastPreview";
import TechStack from "../components/TechStack";
import Highlights from "../components/Highlights";
import CTA from "../components/CTA";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <main>

      <LandingNavbar />

      <Hero />

      <Features />

      <Statistics />

      <ForecastPreview />

      <TechStack />

      <Highlights />

      <CTA />

      <Footer />

    </main>
  );
}