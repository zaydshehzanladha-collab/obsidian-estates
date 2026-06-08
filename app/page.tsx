import { CustomCursor } from "@/components/obsidian/CustomCursor";
import { Navigation } from "@/components/obsidian/Navigation";
import { Hero } from "@/components/obsidian/Hero";
import { Ticker } from "@/components/obsidian/Ticker";
import { Properties } from "@/components/obsidian/Properties";
import { WhyUs } from "@/components/obsidian/WhyUs";
import { Testimonials } from "@/components/obsidian/Testimonials";
import { Contact } from "@/components/obsidian/Contact";
import { Footer } from "@/components/obsidian/Footer";

export default function Home() {
  return (
    <>
      <CustomCursor />
      <Navigation />
      <main>
        <Hero />
        <Ticker />
        <Properties />
        <WhyUs />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
