import { Navbar } from "@/components/skyline/Navbar";
import { Hero } from "@/components/skyline/Hero";
import { Capabilities } from "@/components/skyline/Capabilities";
import { DemoSection } from "@/components/skyline/DemoSection";
import { Compliance } from "@/components/skyline/Compliance";
import { Impact } from "@/components/skyline/Impact";
import { Footer } from "@/components/skyline/Footer";

const Index = () => {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <Capabilities />
      <DemoSection />
      <Compliance />
      <Impact />
      <Footer />
    </main>
  );
};

export default Index;
