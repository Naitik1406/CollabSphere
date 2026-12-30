
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Categories from "../components/Categories";
import Features from "../components/Features";
import HowItWorks from "../components/HowItWorks";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#080b18] text-white">

      {/* Navigation */}
      <Navbar />

      {/* Hero / Introduction */}
      <Hero />

      {/* Explore Talent Categories */}
      <Categories />

      {/* Platform Features */}
      <Features />

      {/* How CollabSphere Works */}
      <HowItWorks />

      {/* Footer */}
      <Footer />

    </main>
  );
}
